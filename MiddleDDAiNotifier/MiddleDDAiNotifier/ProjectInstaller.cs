using System.ComponentModel;
using System.Configuration.Install;
using System.ServiceProcess;

namespace MiddleDDAiNotifier
{
    [RunInstaller(true)]
    public class ProjectInstaller : Installer
    {
        /***
         * D:\projects-2\MiddleDDAiNotifier\MiddleDDAiNotifier\bin\Debug>installutil /uninstall MiddleDDAiNotifier.exe
         * D:\projects-2\MiddleDDAiNotifier\MiddleDDAiNotifier\bin\Debug>installutil MiddleDDAiNotifier.exe
         */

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
