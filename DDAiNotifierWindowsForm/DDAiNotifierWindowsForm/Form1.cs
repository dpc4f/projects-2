using MiddleDDAiNotifier;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Timers;
using System.Windows.Forms;

namespace DDAiNotifierWindowsForm
{
    public partial class Form1 : Form   
    {
        protected static bool boolRequestFinished = false;
        private static System.Timers.Timer aTimer;
        private static int count = 0;

        public Form1()
        {
            InitializeComponent();
        }

        private void Form1_Load(object sender, EventArgs e)
        {
            TimeServerReader.Initialize();
            SetTimer();
            this.textBox1.Text = "Waiting ...";
        }

        private void SetTimer()
        {
            // Create a timer with a two second interval.
            aTimer = new System.Timers.Timer(1000);
            // Hook up the Elapsed event for the timer. 
            aTimer.Elapsed += this.OnTimedEvent;
            aTimer.AutoReset = true;
            aTimer.Enabled = true;
        }

        private void OnTimedEvent(Object source, ElapsedEventArgs e)
        {
            boolRequestFinished = false;
            
            do
            {
                WriteToTex();
                System.Threading.Thread.Sleep(2500);
            } while (boolRequestFinished == false);
        }

        protected async Task WriteToTex()
        {
            try
            {
                // Set a variable to the Documents path.
                string docPath = ".\\";
                string fname = "DDAiNotifier-" + count.ToString() + ".tex"; 
                string data = string.Empty;

                using (StreamWriter outputFile = new StreamWriter(Path.Combine(docPath, "DDAiNotifier.tex"), true))
                {
                    outputFile.WriteLine(count.ToString());
                    outputFile.Close();
                }

                data = await TimeServerReader.ReadTime();

                // Write the string array to a new file named "WriteLines.txt".
                using (StreamWriter outputFile = new StreamWriter(Path.Combine(docPath, fname), true))
                {
                    outputFile.WriteLine(data);
                    outputFile.Close();
                }
            }
            catch (Exception ex)
            {
                // Console.Write(ex.ToString());
            }
            finally
            {
                boolRequestFinished = true;
                ++count;
            }
        }

    }
}
