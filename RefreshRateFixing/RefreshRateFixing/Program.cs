using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceProcess;
using System.Text;
using System.Threading.Tasks;

namespace RefreshRateFixing
{
    static class Program
    {
        /// <summary>
        /// The main entry point for the application.
        /// 
        /// 
        /// periodically check { laptop screen; monitors }' refresh rate
        /// if the rate is different than 50Hz; set it back to 50Hz
        /// 
        /// 
        /// we're heading to AI-axis
        /// 
        /// </summary>
        static void Main()
        {
            ServiceBase[] ServicesToRun;
            ServicesToRun = new ServiceBase[]
            {
                new Service1()
            };
            ServiceBase.Run(ServicesToRun);
        }
    }
}
