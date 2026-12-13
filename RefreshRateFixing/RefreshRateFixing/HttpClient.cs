using System;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Threading.Tasks;

namespace MiddleDDAiNotifier
{
    public class TimeServerReader
    {
        static HttpClient client = new HttpClient();

        public static async Task<string> ReadTime()
        {
            string result = string.Empty;

            // Update port # in the following line.
            client.BaseAddress = new Uri("http://localhost:8080/");
            client.DefaultRequestHeaders.Accept.Clear();
            client.DefaultRequestHeaders.Accept.Add(
                new MediaTypeWithQualityHeaderValue("application/json"));

            string uriPath = "api/TimeRequester";
            HttpResponseMessage response = await client.GetAsync(uriPath);
            if (response.IsSuccessStatusCode)
            {
                result = await response.Content.ReadAsStringAsync();
            }

            return result;
            }
    }
}

