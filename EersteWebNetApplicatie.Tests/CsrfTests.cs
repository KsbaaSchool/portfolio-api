using EersteWebNetApplicatie.DTOs;
using Microsoft.AspNetCore.Mvc.Testing;
using System.Net;
using System.Net.Http.Json;

namespace EersteWebNetApplicatie.Tests
{
    public class CsrfTests : IClassFixture<TestFactory>
    {
        readonly TestFactory factory;
        public CsrfTests(TestFactory factory) { this.factory = factory; }

        [Fact]
        public async Task Registreer_ZonderKaartje_Geeft400()
        {
            HttpClient zonderKaartje = factory.CreateClient(new WebApplicationFactoryClientOptions { BaseAddress = new Uri("https://localhost") });

            HttpResponseMessage antwoord = await zonderKaartje.PostAsJsonAsync("/api/Account/register",
                new RegisterDTO { email = Guid.NewGuid() + "@test.nl", wachtwoord = "Asd1." + Guid.NewGuid() });

            Assert.Equal(HttpStatusCode.BadRequest, antwoord.StatusCode);   
        }
    }
}