using MiddleDDAiNotifier;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Timers;
using System.Windows.Forms;

namespace DDAiNotifierWindowsForm
{
    public partial class Form1 : Form   
    {

        public const int FIRST_DIGI_YEAR_FIRST_DDAi = 2024;
        public const int DIGIT_FIVE = 5;
        public const int WAN_DDAi_IN_YEARS = 8;
        public const string SUCCESS_STR = "Success";
        public const string WRONG_TIME_STR = "Wrong Time";
        public const string FAILURE_STR = "-1";

        private static System.Timers.Timer aTimer;
        private static bool boolRequestFinished = false;
        private static int count = 0;
        private static string returnStr = string.Empty;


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
            aTimer = new System.Timers.Timer(1000 * 2 * 1);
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

            WriteToTex(returnStr);
        }


        protected async void CheckYearNoInRecentDDAi()
        {
            string data = WRONG_TIME_STR;
            string message = "cheer it up";

            try
            {
                data = await TimeServerReader.ReadTime();
                string[] strArray = data.Split(' ');
                data = strArray[0].Replace("\"", "");
                DateTime date = DateTime.Parse(data);


                int digiYear = date.Year;
                int monthIdx = date.Month;
                int soleDateIdx = date.Day;

                int yearNo = (digiYear - FIRST_DIGI_YEAR_FIRST_DDAi + 1) % WAN_DDAi_IN_YEARS;

                if (yearNo != DIGIT_FIVE)
                {
                    message = "we are @" + yearNo.ToString() + " of the recent DDAi";
                    data = WRONG_TIME_STR;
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

            returnStr = data;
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

    }
}
