using System;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Threading.Tasks;

namespace MiddleDDAiNotifier
{
    public class TimeServerReader
    {
        static HttpClient client = null;
        static string uriPath = null;

        public static void Initialize()
        {
            client = new HttpClient();

            // Update port # in the following line.
            client.BaseAddress = new Uri("http://localhost:8080/");
            uriPath = "api/TimeRequester";
            client.DefaultRequestHeaders.Accept.Clear();
            client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
        }

        public static async Task<string> ReadTime()
        {
            string result = string.Empty;

            HttpResponseMessage response = await client.GetAsync(uriPath);
            if (response.IsSuccessStatusCode)
            {
                result = await response.Content.ReadAsStringAsync();
            }

            return result;
        }
    }
}

