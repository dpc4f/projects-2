using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Diagnostics;
using System.Linq;
using System.ServiceProcess;
using System.Text;
using System.Threading.Tasks;
using System;
using System.Collections;
using System.ComponentModel;
using System.Configuration.Install;
using System.ServiceProcess;
using System.IO;
using System.Threading;
using System.Timers;

namespace MiddleDDAiNotifier
{
    public partial class Service1 : ServiceBase
    {
        public const int FIRST_DIGI_YEAR_FIRST_DDAi = 2024;
        public const int SECOND_MIKE_YEAR_FROM_CUR_YEAR = 2029;
        public const int DIGIT_FIVE = 5;
        public const int WAN_DDAi_IN_YEARS = 8;
        public const string SUCCESS_STR = "Success";
        public const string WRONG_TIME_4_MIKE_STR = "Wrong Time (thoi gian chuot chua toi)";
        public const string FAILURE_STR = "-1";

        private static System.Timers.Timer aTimer;
        private static bool boolRequestFinished = false;
        private static int count = 0;
        private static string returnStr = string.Empty;

        public Service1()
        {
            InitializeComponent();
        }

        protected override void OnStart(string[] args)
        {
            /*
             * 
             * static DIGI_YEAR_OF_FIRST_UNYT = 2024;
             * --> the first DDAi began from 2024
             *
             * [algorithm]
             *   + get the first year of the recent DDAi
             *   + add to 5
             *   + check if it's the recent year
             *     - case YES <-- print a log message
             *     - case NO <-- each week begun by Thaw print remaining months 'N' days
             * 
             */

            // [; nr] implement the algorithm
            //          --> investigate the logging utility NLogger
            //

            TimeServerReader.Initialize();
            SetTimer();
        }

        private void SetTimer()
        {
            // Create a timer with a one week interval.
            // aTimer = new System.Timers.Timer(1000 * 60 * 60 * 24 * 7);
            aTimer = new System.Timers.Timer(1000 * 60 * 1); // <-- 1 minute(s) 4 testing purpose
            // Hook up the Elapsed event for the timer. 
            aTimer.Elapsed += this.OnTimedEvent;
            aTimer.AutoReset = true;
            aTimer.Enabled = true;
        }

        private void OnTimedEvent(Object source, ElapsedEventArgs e)
        {
            boolRequestFinished = false;
            returnStr = FAILURE_STR;

            do
            {
                CheckYearNoInRecentDDAi();
                Thread.Sleep(60500);
            } while (boolRequestFinished == false);

            // WriteToTex(returnStr);
        }


        protected async void CheckYearNoInRecentDDAi()
        {
            string data = WRONG_TIME_4_MIKE_STR;
            string message = "cheer it up";
            DateTime parsedDate = DateTime.MinValue;

            try
            {
                data = await TimeServerReader.ReadTime();
                string[] strArray = data.Split(' ');
                data = strArray[0].Replace("\"", "");
                parsedDate = DateTime.Parse(data);

                int digiYear = parsedDate.Year;
                int monthIdx = parsedDate.Month;
                int soleDateIdx = parsedDate.Day;

                int yearNo = (digiYear - FIRST_DIGI_YEAR_FIRST_DDAi + 1) % WAN_DDAi_IN_YEARS;

                if (yearNo != DIGIT_FIVE)
                {
                    message = "we are @" + yearNo.ToString() + " of the recent DDAi";
                    data = WRONG_TIME_4_MIKE_STR;
                }
                else
                { 
                    // message is assigned 'cheer it up' in the upper part
                    data = SUCCESS_STR;
                }

                WriteToTex(message);

            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.ToString());
                data = FAILURE_STR;
            }
            finally
            {
                if (parsedDate != DateTime.MinValue)
                    WriteToTex(CalculateDayDiff(parsedDate));

                WriteToTex(data);
            }
        }

        protected string CalculateDayDiff(DateTime serverDate)
        {
            int year = SECOND_MIKE_YEAR_FROM_CUR_YEAR;
            int hereYear = DateTime.Now.Year;

            while (year < hereYear)
            {
                year += WAN_DDAi_IN_YEARS;
            }
            DateTime ddaiNearestYear = new DateTime(year, 1, 1, 0, 0, 0, DateTimeKind.Local);

            TimeSpan diff = ddaiNearestYear.Subtract(serverDate);
            int totalDays = (int) diff.TotalDays;
            int months = totalDays / 30;
            int days = totalDays - (months * 30);

            return "~" + months.ToString() + " months w/ " + days.ToString() + " days";
        }

        protected void WriteToTex(string message)
        {
            try
            {
                // Set a variable to the Documents path.
                string docPath = "C:\\DDAiNotifier\\";
                string fname = "DDAiNotifier.tex";

                //data = await TimeServerReader.ReadTime();

                // Write the string array to a new file named "WriteLines.txt".
                using (StreamWriter outputFile = new StreamWriter(Path.Combine(docPath, fname), true))
                {
                    outputFile.WriteLine(message);
                    outputFile.Close();
                }
            }
            catch (Exception ex)
            {
                Console.Write(ex.ToString());
            }
            finally
            {
                boolRequestFinished = true;
                ++count;
            }
        }

        protected static void WriteToTexLocalTime()
        {
            DateTime dt = DateTime.Now;
            string docPath = "C:\\DDAiNotifier\\";
            // Write the string array to a new file named "WriteLines.txt".
            using (StreamWriter outputFile = new StreamWriter(Path.Combine(docPath, "DDAiNotifier.tex"), true))
            {
                outputFile.WriteLine(dt.ToString());
                outputFile.Close();
            }
        }

        protected override void OnStop()
        {
            aTimer.Enabled = false;
            aTimer.Dispose();
            Console.WriteLine("\nDestroying timer.");
        }
    }

    /***
     *[ref link]
     *  https://www.aspsnippets.com/Articles/1442/Write-to-Log-File-Text-File-using-Windows-Service-in-C-and-VBNet/#google_vignette
     *
     */
}

namespace MiddleDDAiNotifier // Note to change to your project's namespace
{
    [RunInstaller(true)]
    public class ProjectInstaller : Installer
    {
        private ServiceProcessInstaller processInstaller;
        private ServiceInstaller serviceInstaller;

        public ProjectInstaller()
        {
            // 1. Instantiate the process installer (shared by all services)
            processInstaller = new ServiceProcessInstaller();
            // Set the account under which the service runs, LocalSystem is the most common
            processInstaller.Account = ServiceAccount.LocalSystem;

            // 2. Instantiate the service installer (specific to the current service)
            serviceInstaller = new ServiceInstaller();
            // The following ServiceName must match the ServiceName property in your service code exactly
            serviceInstaller.ServiceName = "DDAiNotifier";
            serviceInstaller.DisplayName = "Middle Of DDAi Announcer";
            serviceInstaller.StartType = ServiceStartMode.Automatic; // Or Automatic

            // 3. Add them to the installer collection
            Installers.Add(processInstaller);
            Installers.Add(serviceInstaller);
        }
    }
}


// Set a variable to the Documents path.
//string docPath = "C:\\DDAiNotifier\\";
//string fname = "DDAiNotifier.tex";


//// Write the string array to a new file named "WriteLines.txt".
//using (StreamWriter outputFile = new StreamWriter(Path.Combine(docPath, fname), true))
//{
//    outputFile.WriteLine(message);
//    outputFile.Close();
//}


