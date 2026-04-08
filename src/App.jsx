
import  Logo from './assets/images/Logo.png'
import background from './assets/images/background.png'
import hero from './assets/images/hero.png'
import icon from './assets/images/icon.png'
import icon1 from './assets/images/icon1.png'
import background1 from './assets/images/background1.png'
import Image1 from './assets/images/Image1.png'
import background2 from './assets/images/background2.png'
import Play from './assets/images/Play.png' 
import icon2 from './assets/images/icon2.png'
import icon3 from './assets/images/icon3.png'
import icon4 from './assets/images/icon4.png'
import icon5 from './assets/images/icon5.png'
import icon6 from './assets/images/icon6.png'
import icon7 from './assets/images/icon7.png'
import Logo21 from './assets/images/Logo21.png'
import svg from './assets/images/svg.png'
import Group30 from './assets/images/Group30.png'
import Group31 from './assets/images/Group31.png'
import Group32 from './assets/images/Group32.png'
import Group33 from './assets/images/Group33.png'
import brauther from './assets/images/brauther.png'


export default function App(){
  return (
    <div style={{fontFamily:"sans-serif"}}>


    <div style={{ marginTop:'20px', display:'flex', alignItems:'center', justifyContent:'space-evenly' }}>
    <div>

    <img src={Logo} alt="" />
    </div>
    <div style={{display:'flex', gap:'20px', alignItems:'center'}}>
      <p>Home</p>
      <p>Service</p>
      <p>About</p>
      <p>The Team</p>
      <p>Pricing</p>
      <p>Contact</p>
    </div>
    <div>
      <button style={{ width:'120px', height:'50px', borderRadius:'10px', backgroundColor:'#35AFBF', color:'white', border:'none',  }}>Sign Up</button>
    </div>
    </div>
    <div style={{ 
        width: '100%', 
        height: '600px',  
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div style={{display:'flex' , justifyContent:"space-evenly"}}>
          <div>
            <h1 style={{width:'553px', paddingTop:'100px', fontSize:'51px', color:'#35AFBF'}}>Make <span style={{fontSize:'51px', color:'black'}}> a Creative solutions for your Creative </span>ideas.</h1>
            <p style={{width:'483px', fontSize:'21px', marginTop:'20px'}}>We are here to give you effective ideas. We help the brands to become what they want. </p>
             <button style={{ width:'190px', height:'62px', borderRadius:'10px', backgroundColor:'#35AFBF', color:'white', border:'none', marginTop:"20px", fontSize:"18px" }}>Get Started</button>
          </div>
          <div>
            <img style={{width:"535px", marginLeft:"-150px", paddingTop:"100px" }} src={hero} alt="" />
          </div>
        </div>
      </div>
      <div style={{display:"flex", flexDirection:"column", alignItems:"center"}}>
        <h1 style={{fontSize:"40px", marginTop:"50px"}}>We provide great services</h1>
        <p style={{ color:"#707273",  fontSize:"16px", maxWidth:"507px", textAlign:"center"}}>We help people to think independent. Be the boss of your brand and be the storyteller. An appropriate approach.</p>
      </div>
      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"30px"}}>
        <div style={{width:"262px", height:"263px" , backgroundColor:"#A3E0E8", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
          <img src={icon} alt="" />
          <h1 style={{textAlign:"center", fontSize:"21px"}}>Web Design</h1>
          <p style={{width:"217px", textAlign:"center", fontSize:"16px"}}>Powerful creations for the practice safe design.</p>
        </div>
         <div style={{width:"262px", height:"263px" , display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
          <img src={icon1} alt="" />
          <h1 style={{textAlign:"center", fontSize:"21px"}}>Identity & Branding</h1>
          <p style={{width:"217px", textAlign:"center", fontSize:"16px"}}>Powerful creations for the practice safe design.</p>
        </div>
         <div style={{width:"262px", height:"263px" , display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
          <img src={background1} alt="" />
          <h1 style={{textAlign:"center", fontSize:"21px"}}>Print and Packaging</h1>
          <p style={{width:"217px", textAlign:"center", fontSize:"16px"}}>Powerful creations for the practice safe design.</p>
        </div>
         <div style={{width:"262px", height:"263px" , display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
          <img src={background1} alt="" />
          <h1 style={{textAlign:"center", fontSize:"21px"}}>Content Writing</h1>
          <p style={{width:"217px", textAlign:"center", fontSize:"16px"}}>Powerful creations for the practice safe design.</p>
        </div>
      </div>
     <div style={{display:"flex", justifyContent:"space-evenly"}}>
      <div style={{marginTop:"200px"}}>
        <h1>Johnatan Doe </h1>
        <p>Marketing Specialist</p>
        <p style={{width:"450px"}}>To make your web design company famous in the little
we are here to provide you as many as catchy and useful
web design company will surely help your company.</p>
        <button style={{width:"150px", height:"50px", color:"#35AFBF", border:"1px, solid, #35AFBF", backgroundColor:"white", marginTop:"30px"}}>Learn More</button>
      </div>
      <div>
        <img style={{marginTop:"150px"}} src={Image1} alt="" />
      </div>
     </div>
     <div style={{ 
        width: '100%', 
        height: '510px',  
        backgroundImage: `url(${background2})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        marginTop:"100px",
        color:"white",
        display:"flex",flexDirection:"column",textAlign:"center",alignItems:"center",justifyContent:"center"

      }}>
        <h1 style={{fontSize:"36px"}}>Watch how we work</h1>
        <p style={{fontSize:"18px", maxWidth:"765px"}}>Capture more customers with a great brand recall. Whether you need a tising or as a tagline for your business, our slogan generator will help you come up with us.</p>
        <img style={{marginTop:"20px"}} src={Play} alt="" />
      </div>
        <div style={{display:"flex", flexDirection:"column", alignItems:"center"}}>
        <h1 style={{fontSize:"40px", marginTop:"100px"}}>Best features in the world</h1>
        <p style={{ color:"#707273",  fontSize:"16px", maxWidth:"750px", textAlign:"center"}}>Capture more customers wd recall. Whether you need a tising or as a tagline for you. Capture more customers wd recall. Whether you need a tising or as a tagline for you.</p>
      </div>
      <div>
      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"30px"}}>
       <div style={{width:"262px", height:"263px" , display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
          <img src={icon2} alt="" />
          <h1 style={{textAlign:"center", fontSize:"21px"}}>Sleek and smooth animation</h1>
          <p style={{width:"315px", textAlign:"center", fontSize:"16px"}}>Powerful creations for the practice safe design creations for the prac.</p>
        </div>
        <div style={{width:"262px", height:"263px" , display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
          <img src={icon3} alt="" />
          <h1 style={{textAlign:"center", fontSize:"21px"}}>Crafted with detail</h1>
          <p style={{width:"315px", textAlign:"center", fontSize:"16px"}}>Powerful creations for the practice safe design creations for the prac.</p>
        </div>
        <div style={{width:"262px", height:"263px" , display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
          <img src={icon4} alt="" />
          <h1 style={{textAlign:"center", fontSize:"21px"}}>Save your time</h1>
          <p style={{width:"315px", textAlign:"center", fontSize:"16px"}}>Powerful creations for the practice safe design creations for the prac.</p>
        </div>
      </div>
         <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"30px"}}>
       <div style={{width:"262px", height:"263px" , display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
          <img src={icon5} alt="" />
          <h1 style={{textAlign:"center", fontSize:"21px"}}>Responsive on any device</h1>
          <p style={{width:"315px", textAlign:"center", fontSize:"16px"}}>Powerful creations for the practice safe design creations for the prac.</p>
        </div>
        <div style={{width:"262px", height:"263px" , display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
          <img src={icon6} alt="" />
          <h1 style={{textAlign:"center", fontSize:"21px"}}>Easy to customize</h1>
          <p style={{width:"315px", textAlign:"center", fontSize:"16px"}}>Powerful creations for the practice safe design creations for the prac.</p>
        </div>
        <div style={{width:"262px", height:"263px" , display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
          <img src={icon7} alt="" />
          <h1 style={{textAlign:"center", fontSize:"21px"}}>Quickly effective support</h1>
          <p style={{width:"315px", textAlign:"center", fontSize:"16px"}}>Powerful creations for the practice safe design creations for the prac.</p>
        </div>
      </div>
      </div>
          <div style={{ 
        width: '100%', 
        height: '500px',  
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        marginTop:"100px",
        display:"flex",flexDirection:"column",textAlign:"center",alignItems:"center",justifyContent:"center"

      }}>
        <img src={Logo21} alt="" />
        <h3 style={{maxWidth:"1072px", fontSize:"32px"}}>“Always a pleasure to work with The Agency Creative. Such professional and happy people and you know you’ll receive a quick innovative and no fuss service.”</h3>
        <img src={svg} alt="" />
      </div>
      <div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", marginTop:"100px"}}>
        <h1 style={{maxWidth:"654px", fontSize:"38px", textAlign:"center"}}>People have tried to predict the future since the dawn of time.</h1>
        <button style={{width:"170px", height:"50px", backgroundColor:"#35AFBF", borderRadius:"10px", color:'white',border:"none"}}>Get Started</button>
      </div>
      <div style={{width:"100%", height:"550px", backgroundColor:"#2C353E", color:"white", marginTop:"100px"}}>
        <div style={{display:"flex", justifyContent:"space-evenly"}}>
        <div style={{paddingTop:"100px"}}>
          <h1 style={{fontSize:"21px"}}>Freelancer</h1>
          <img src={Group30} alt="" />
          <p style={{fontSize:"16px", marginTop:"10px"}}>5 Psd fles included</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>24 hours free support</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>Multiple features installed</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>100 Elements PSD + Al</p>
          <button style={{width:"138px", height:"50px", border:"1px solid white", backgroundColor:"#2C353E", color:"white", borderRadius:"15px"}}>Subscribe</button>
        </div>
         <div style={{paddingTop:"100px"}}>
          <h1 style={{fontSize:"21px"}}>Corporate</h1>
          <img src={Group31} alt="" />
          <p style={{fontSize:"16px", marginTop:"10px"}}>5 Psd fles included</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>24 hours free support</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>Multiple features installed</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>100 Elements PSD + Al</p>
          <button style={{width:"138px", height:"50px", border:"1px solid white", backgroundColor:"#2C353E", color:"white", borderRadius:"15px"}}>Subscribe</button>
        </div>
         <div style={{paddingTop:"100px"}}>
          <h1 style={{fontSize:"21px"}}>Agency</h1>
          <img src={Group32} alt="" />
          <p style={{fontSize:"16px", marginTop:"10px"}}>5 Psd fles included</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>24 hours free support</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>Multiple features installed</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>100 Elements PSD + Al</p>
          <button style={{width:"138px", height:"50px", border:"1px solid white", backgroundColor:"#2C353E", color:"white", borderRadius:"15px"}}>Subscribe</button>
        </div>
         <div style={{paddingTop:"100px"}}>
          <h1 style={{fontSize:"21px"}}>Enterprise</h1>
          <img src={Group33} alt="" />
          <p style={{fontSize:"16px", marginTop:"10px"}}>5 Psd fles included</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>24 hours free support</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>Multiple features installed</p>
          <p style={{fontSize:"16px", marginTop:"10px"}}>100 Elements PSD + Al</p>
          <button style={{width:"138px", height:"50px", border:"1px solid white", backgroundColor:"#2C353E", color:"white", borderRadius:"15px"}}>Subscribe</button>
        </div>
        </div>
        <hr style={{width:"83%", marginLeft:"150px", border:"1px solid #4B4B4B", marginTop:"30px"}} />
        <div style={{display:"flex" , alignItems:"center", justifyContent:"space-between", marginLeft:"150px"}}>
          <div style={{display:'flex', gap:'20px', alignItems:'center'}}>
      <p>Home</p>
      <p>Service</p>
      <p>About</p>
      <p>The Team</p>
      <p>Pricing</p>
      <p>Contact</p>
    </div>
    <div>
      <img style={{marginRight:"150px"}} src={brauther} alt="" />
    </div>
        </div>
        <p style={{marginLeft:"150px", fontSize:"11px"}}>@ A new era 2016. Awesome wireframe  by Andrei Dorin</p>
      </div>
    </div>
  );
}
