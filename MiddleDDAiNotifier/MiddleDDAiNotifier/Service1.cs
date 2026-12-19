using System;
using System.ServiceProcess;
using System.IO;
using System.Threading;
using System.Timers;

namespace MiddleDDAiNotifier
{
    public partial class Service1 : ServiceBase
    {
        public const int FIRST_DIGI_YEAR_FIRST_DDAi = 2024;
        public const int SECOND_MIKE_YEAR_FROM_CUR_YEAR = 2029; // the first mice's year is 2021 which occurred in the past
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
            // // --> done [use *.TEX instead of NLogger]

            TimeServerReader.Initialize();
            SetTimer();
        }

        private void SetTimer()
        {
            const int A_WEEK_IN_MILLISECONDS = 1000 * 60 * 60 * 24 * 7;
            // Create a timer with a one week interval
            // aTimer = new System.Timers.Timer(A_WEEK_IN_MILLISECONDS);
            aTimer = new System.Timers.Timer(1000 * 60 * 10); // <-- 10 minute(s) 4 testing purpose
            aTimer.Elapsed += this.OnTimedEvent; // Inject the Elapsed event for the timer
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
                int monthLoc = parsedDate.Month;
                int soleDateIdx = parsedDate.Day;

                int yearPos = (digiYear - FIRST_DIGI_YEAR_FIRST_DDAi + 1) % WAN_DDAi_IN_YEARS;

                if (yearPos != DIGIT_FIVE)
                {
                    message = "we are @" + yearPos.ToString() + " of the recent DDAi";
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
                string docPath = "C:\\";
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

        protected override void OnStop()
        {
            aTimer.Enabled = false;
            aTimer.Dispose();
            Console.WriteLine("\nDestroying timer");
        }
    }
}

