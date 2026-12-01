





using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using EersteWebNetApplicatie.DTOs;
using System.Net;
using Microsoft.AspNetCore.Authorization;


namespace EersteWebNetApplicatie.Controllers
{


    [ApiController]
    [Route("api/[controller]")]
    public class AccountController : ControllerBase
    {

        readonly UserManager<IdentityUser> userManager;

        readonly SignInManager<IdentityUser> signinmangaer;

        public AccountController(UserManager<IdentityUser> userManager, SignInManager<IdentityUser> signInManager)
        {

            this.userManager = userManager;
            this.signinmangaer = signInManager;


        }



        [Authorize]
        [HttpPost("signout")]
        public async Task<ActionResult> Signout()
        {
            await signinmangaer.SignOutAsync();

                return Ok();

        }


            [Authorize]
        [HttpGet("check_Account")]
        public async Task<ActionResult> GetAccount() {

            IdentityUser? user = await userManager.GetUserAsync(User);


            if (user == null){

                return NotFound();
            } else {

                String? email = user.Email;

                IList<string> usersrol = await userManager.GetRolesAsync(user);
        
                return Ok(new { email, usersrol});
            }
        }



            [HttpPost("register")]
        public async Task<ActionResult> Register(RegisterDTO dto)
        {

            IdentityUser user = new IdentityUser { UserName = dto.email, Email = dto.email };
            IdentityResult result = await userManager.CreateAsync(user, dto.wachtwoord);





            if (!result.Succeeded) { return BadRequest(result.Errors); }
            else
            {
                await userManager.AddToRoleAsync(user, "Gast");
                return Ok();
            }  
        }





        [HttpPost("login")]
        public async Task<ActionResult> Login(LoginDTO dto) {


            IdentityUser? user = await userManager.FindByEmailAsync(dto.email);
            if (user == null) { return Unauthorized(); }



            Boolean wwGoed = await userManager.CheckPasswordAsync(user,dto.wachtwoord);


            // Claude zei dat het zo sneller kan:
            // SigninResult result = await signinmangaer.PasswordSignInAsync(user, dto.wachtwoord, false, false);       (btw siginresult bestaat ook in mvc niet vergeten)

            if (wwGoed)
            {

                await signinmangaer.SignInAsync(user, false);

                return Ok(); 
            }

            return Unauthorized();

        
        }


    }
    
}
