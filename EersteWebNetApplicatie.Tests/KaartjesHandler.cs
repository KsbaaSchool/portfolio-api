using System.Net.Http.Json;

namespace EersteWebNetApplicatie.Tests
{
    public class KaartjesHandler : DelegatingHandler             
    {
        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            if (request.Method != HttpMethod.Get)                   
            {
                HttpRequestMessage kaartjeVraag = new HttpRequestMessage(HttpMethod.Get, new Uri(request.RequestUri, "/api/Security/csrf"));
                HttpResponseMessage kaartjeAntwoord = await base.SendAsync(kaartjeVraag, cancellationToken);   
                KaartjeDTO kaartje = await kaartjeAntwoord.Content.ReadFromJsonAsync<KaartjeDTO>(cancellationToken); 

                request.Headers.Add("X-CSRF-TOKEN", kaartje.token);   
            }

            return await base.SendAsync(request, cancellationToken);   
        }
    }


        public class KaartjeDTO
        {
            public string token { get; set; } = "";
        }
    


}