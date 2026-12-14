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
        public const int FIRST_YEAR_FIRST_DDAi = 2024;
        private static System.Timers.Timer aTimer;
        private static bool boolRequestFinished = false;

        public Service1()
        {
            InitializeComponent();
        }

        protected async override void OnStart(string[] args)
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

            SetTimer();
        }

        private static void SetTimer()
        {
            // Create a timer with a two second interval.
            aTimer = new System.Timers.Timer(3000);
            // Hook up the Elapsed event for the timer. 
            aTimer.Elapsed += OnTimedEvent;
            aTimer.AutoReset = true;
            aTimer.Enabled = true;
        }

        private static void OnTimedEvent(Object source, ElapsedEventArgs e)
        {
            boolRequestFinished = false;
            int count = 0;

            do
            {
                WriteToTex();
                System.Threading.Thread.Sleep(500);
                string docPath = "C:\\DDAiNotifier\\";
                // Write the string array to a new file named "WriteLines.txt".
                using (StreamWriter outputFile = new StreamWriter(Path.Combine(docPath, "DDAiNotifier.tex"), true))
                {
                    outputFile.WriteLine("so lan thread sleep: " + (++count).ToString());
                    outputFile.Close();
                }
            } while (boolRequestFinished == false);
        }

        private static void OnTimedEvent_2(Object source, ElapsedEventArgs e)
        {
            //await WriteToTex();
            WriteToTexLocalTime();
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

        protected async static Task WriteToTex(string data = null)
        {
            // Set a variable to the Documents path.
            string docPath = "C:\\DDAiNotifier\\";

            if (data == null)
            {
                data = await TimeServerReader.ReadTime();
            }

            // Write the string array to a new file named "WriteLines.txt".
            using (StreamWriter outputFile = new StreamWriter(Path.Combine(docPath, "DDAiNotifier.tex"), true))
            {
                outputFile.WriteLine(data ?? string.Empty);
                outputFile.Close();
            }

            boolRequestFinished = true;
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
