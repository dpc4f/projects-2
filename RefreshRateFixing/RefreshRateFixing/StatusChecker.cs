using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace MiddleDDAiNotifier
{
    class StatusChecker
    {
        private int invokeCount;
        private int maxCount;

        public StatusChecker(int count)
        {
            invokeCount = 0;
            maxCount = count;
        }

        // This method is called by the timer delegate.
        public void CheckStatus(Object stateInfo)
        {
            AutoResetEvent autoEvent = (AutoResetEvent) stateInfo;

            WriteToTex();

            if (invokeCount == maxCount)
            {
                // Reset the counter and signal the waiting thread.
                invokeCount = 0;
                autoEvent.Set();
            }
        }

        protected async static void WriteToTex(string data = null)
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
        }


    }
}
