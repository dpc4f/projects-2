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

namespace MiddleDDAiNotifier
{
    public partial class Service1 : ServiceBase
    {
        public const int FIRST_YEAR_FIRST_DDAi = 2024;
        private System.Threading.Timer stateTimer = null;

        public Service1()
        {
            InitializeComponent();
        }

        protected override async void OnStart(string[] args)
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
           
            //string strTime = await TimeServerReader.ReadTime();
            //WriteToTex(strTime);

            //timer = new System.Timers.Timer(10000);
            //timer.Elapsed += new ElapsedEventHandler(OnTimedEvent);
            //timer.Enabled = true;

            // Create an AutoResetEvent to signal the timeout threshold in the
            // timer callback has been reached.
            var autoEvent = new AutoResetEvent(false);

            var statusChecker = new StatusChecker(1000000);

            // Create a timer that invokes CheckStatus after one second, 
            // and every 1/4 second thereafter.
            Console.WriteLine("{0:h:mm:ss.fff} Creating timer.\n", DateTime.Now);
            var stateTimer = new Timer(statusChecker.CheckStatus, autoEvent, 1000, 250);

            // When autoEvent signals, change the period to every half second.
            autoEvent.WaitOne();
            stateTimer.Change(0, 500);
            Console.WriteLine("\nChanging period to .5 seconds.\n");
        }

        

 

        protected override void OnStop()
        {
            stateTimer.Dispose();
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
