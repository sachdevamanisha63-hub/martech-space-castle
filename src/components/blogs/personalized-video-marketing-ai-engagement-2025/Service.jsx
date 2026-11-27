import React from 'react';
import blog25 from 'public/assets/img/all-images/blogs/Personalized-video-marketing-ai-engagement-2025.png';
// import blog26 from 'public/assets/img/all-images/blogs/Martech-consulting-for-small-businesses-1.jpg';
// import blog27 from 'public/assets/img/all-images/blogs/Martech-consulting-for-small-businesses-2.jpg';
// import AuthImg from 'public/assets/img/all-images/about/Best-It-Solution-470-X-480.png';
import user1 from 'public/assets/img/icons/user1.svg';
import calender1 from 'public/assets/img/icons/calender1.svg';
import comments1 from 'public/assets/img/icons/comments1.svg';
import { Col, Container, Row } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaPlay, FaReply, FaLinkedinIn, FaXTwitter, FaYoutube, FaPinterest } from 'react-icons/fa6';
import Image from 'next/image';
import Link from 'next/link';
import SideBar from '../SideBar-SinglePost';
// import check1 from 'public/assets/img/icons/check1.svg';
import AuthImg from 'public/assets/img/all-images/others/Martech-A.jpg';

const icons = [
  { url: 'https://www.facebook.com/MartechSpaceCastle/', icon: FaFacebookF, background: '#1877F2' },
  { url: 'https://www.instagram.com/martechspacecastle/', icon: FaInstagram, background: 'linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)' },
  { url: 'https://www.linkedin.com/company/martech-space-castle/', icon: FaLinkedinIn, background: '#0A66C2' },
  { url: 'https://x.com/MarTechSpace', icon: FaXTwitter, background: '#000000' },
  { url: 'https://www.youtube.com/@MarTechSpaceCastle', icon: FaYoutube, background: '#FF0000' },
  { url: 'https://in.pinterest.com/martechspacecastle/', icon: FaPinterest, background: '#E60023' },
]

const blog = [
  { description: 'MarTech Space Castle', slug: 'martech-space-castle' },
]

const Service = () => {
  return (
    <>
      <div className="vl-blog-details-section sp5">
        <Container>
          <Row>
            <Col lg={8}>
              <div className="blog-others-sidebar rightside heading7">
                <div className="img1">
                  <Image src={blog25} alt="Post Images" />
                </div>
                <div className="space32" />
                {blog.map((item, idx) => (
                  <ul className="list-author p-0">
                    {/* <li>
                      <Link href="">#BestTechSolution</Link>
                    </li> */}
                    <li>
                      <Link href={`/authors/${item.slug}`}>
                        <Image src={user1} alt="Author Icon" /> {item.description}
                      </Link>
                    </li>
                    <li>
                      <Link href="">
                        <Image src={calender1} alt="Calender Icon" /> 19 November 2025 <span> | </span>
                      </Link>
                    </li>
                    <li>
                      <Link href="">
                        <Image src={comments1} alt="Comments Icon" /> 0 Comments
                      </Link>
                    </li>
                  </ul>
                ))}


                <div className="space24" />
                <h2>Outline</h2>
                <div className="space32" />
                <h4>1. What Is Personalized Video Marketing?</h4>
                <div className="space24" />
                <h4>2. Why Personalization Matters Today</h4>
                <div className="space24" />
                <h4>3. How Personalized Video Marketing Works</h4>
                <div className="space24" />
                <h4>4. Real-World Success Stories</h4>
                <div className="space24" />
                <h4>5. Why Personalized Video Wins Every Time</h4>
                <div className="space24" />
                <h4>6. Tools & Technology Driving Personalized Video Marketing</h4>
                <div className="space24" />
                <h4>7. Conclusion: Welcome to the Engagement Era</h4>

                <div className="space20" />

                {/* <div className="space32" />
                  <div className="img1">
                    <Image src={blog26} alt="Post Images" />
                  </div>
                  <div className="space32" /> */}

                <div className="space16" />
                {/* <Row>
                    <Col lg={6} md={6}>
                      <div className="space30" />
                      <div className="img1 image-anime">
                        <Image src={blog26} alt="Post Images" />
                      </div>
                    </Col>
                    <Col lg={6} md={6}>
                      <div className="space30" />
                      <div className="img1 image-anime">
                        <Image src={blog27} alt="Post Images" />
                      </div>
                    </Col>
                  </Row> */}

                <div className="space16" />
                <p>
                  Why don’t we be honest? Trying to get anybody's attention is not a cinch. Welcome to a scroll-happy society, here everybody loves to scroll and vibe. They just swipe past your content in milliseconds. Advertisements look the same everywhere, and your message sounds the same, and your audience is literally exhausted from receiving content that seems generic. It will happen if it is not tailored to them.<br /> <br />
                  But what's the trick to cut this noise and stand out?<br /> <br />
                  <strong>This is where personalized</strong> <Link className="auth-plink" href="https://en.wikipedia.org/wiki/Video_advertising"> video marketing</Link> steps in. It is that line where data and emotion collide with each other. When you incorporate it in your strategy brands also communicate with the target audience at a human level.<br /> <br />
                  Imagine you're randomly scrolling the reels and a video ad pops up that addresses you by your name, reminding you of a previous purchase you made. Or it is recommending something that’s genuinely based on your daily needs. It won’t feel like marketing to you! All you will feel is that there is a conversation going on. That is when the magic actually takes place.
                </p>

                <div className="space32" />
                <h2>What Is Personalized Video Marketing?</h2>
                <div className="space16" />
                <p>
                  It is the marketing approach when you collaboratively interpret all the data to personalise the ad copies that don't sound zoned out! So make the most of viewer data including name, location, purchase history, interests, or even behavior to create personalized video messages. Why distribute a single universal video to all viewers when you can produce versions that are specially dedicated to each individual or a small set of common interest people?<br /> <br />
                  How about:<br /> <br />

                  <strong>1.) </strong>
                  An advanced fitness app that is sending users a video recalling their weekly performance statistics.<br /> <br />

                  <strong>2.) </strong>
                  A leading real estate company that literally sends listings of their leads specifically based on their budget and location.<br /> <br />

                  <strong>3.) </strong>
                  An insurance company sending a highly personalized renewal reminder video by using your policy details.<br /> <br />

                  It is not only the information but its connection that wins the game. When viewers feel understood and heard they would love to respond. Isn’t it exciting?
                </p>

                <div className="space32" />
                <h3>Why Personalization Matters Today</h3>
                <div className="space16" />
                <p>
                  Understand the fact that your customers don’t want to feel like just another number in your clientele list. They want brands to remember them and make them feel special. They are looking for relevance, recognition, and real engagement, honestly, there’s no wrong in it!<br /> <br />
                  Did you know according to a report by HubSpot personalized videos can surprisingly boost email click-through rates by over 200%. Not only this recently a Cadbury campaign strategically asked for personalized chocolate suggestions and guess what it literally saw 65% higher engagement. <br /> <br />
                  In fact there are many e-commerce stores that saw <strong>significant increase in conversion rate  that too</strong> a  simply by adding a customer’s name in personalized product flashing videos. Can’t wait to be a name in the next shoutout video ads? Even the thought sounds so exciting, right?
                  <br /> <br />
                  If we go beyond the number game, it’s more about the mindset and perspective. People immediately connect with content that feels meaningful and sound. So create content that feels like love at the first sight to them.  Personalized videos convert better, you know why? Because they use data to drive the plot of emotional storytelling.
                </p>

                <div className="space32" />
                <h3>How Personalized Video Marketing Works</h3>
                <div className="space16" />
                <p>
                  This behind the scenes is way simpler than it sounds. Let’s have a look at the step-by-step journey: <br /> <br />

                  <strong>1.) Data Collection:</strong> First of all brands collect the user information through various sources including CRM systems, Website behavior tracking, Email interactions, Purchase history and Social media comments, polls and DMs.
                  <br /> <br />

                  <strong>2.)  Segmentation
                    :</strong>Right segmentation is the key! In this process audiences are grouped based on several factors including interests, actions taken, demographics and buying stage like new lead, hot lead and repeat customer rate.

                  <br /> <br />

                  <strong>3.) Video Personalization
                    :</strong> To give a touch of personalisation they use software or even AI tools. Brands add several dynamic elements into the video like Name, Location, Product recommendation, Past activities (e.g., cart abandoners) along with Offers or pricing details.

                  <br /> <br />

                  <strong>4.) Delivery
                    :</strong> For delivery these personalised videos are further embedded into various formats including Emails, Landing pages, WhatsApp campaigns, Social ads, and Customer onboarding flows.

                  <br /> <br />
                  Let’s understand it well with an <syrong>example:</syrong> There’s a travel and tour company that sends a video having a voiceover: Hey Arpita, Bali is calling! Here are some of the  best packages under ₹75,000. What will be the next step? Arpita will click the link. That’s the true power of relevance.
                </p>

                {/* <div className="space32" />
                  <div className="img1">
                    <Image src={blog27} alt="Post Images" />
                  </div> */}

                <div className="space32" />
                <h3>Real-World Success Stories</h3>
                <div className="space16" />
                <p>
                  Personalized video marketing is not only a theory because it’s already working for leading brands. Here are some of the real time case studies: <br /> <br />

                  <strong>1.) Cadbury India
                    :</strong> Cadbury’s “How Well Do You Know Your Friends?”, campaign was fabulous! It pulled users’ Facebook data and used it to create customized videos recommending different chocolate flavors to different types of people with unique preferences. Guess what? They witnessed massive participation and skyrocketing engagement with that ultimate ad campaign.
                  <br /> <br />

                  <strong>2.)  Lexus:</strong> A well known brand that created more than <strong>1K unique video versions</strong>  based on a car’s features specifically tailored to every viewer’s profile and requirements. Any guesses how it worked? It got <strong>200% more ad recall</strong> than those boring traditional ad campaigns.
                  <br /> <br />

                  <strong>3.) B2B brands like HubSpot & LinkedIn :</strong> Two of the leading B2B brands also cracked successful ad campaigns mantra by using personalised onboarding and sales videos to turn prospects into their long-term and loyal users. In fact high-ticket corporate deals get closer faster than ever when you use personalization.<br /> <br />
                  After going through all these case studies, what are the key takeaways according to you? Well, always remember that whether it is a B2B or a B2C business—personalization is the key for successive video <Link className="auth-plink" href="https://martechspacecastle.com/marketing-strategy-consultation"> marketing strategy </Link> everywhere.
                </p>

                <div className="space32" />
                <h3>Why Personalized Video Wins Every Time</h3>
                <div className="space16" />
                <p>
                  Ever wondered why this drastic shift took place? Nowadays it is highly competitive for brands to stand out in the crowded market. Generic ad campaigns literally become invisible. And sadly business experts are actually trained to ignore them. But this is where personalized video leaves an unforgettable impact. It makes people feel seen, builds trust 2x faster, boosts retention and conversion rates along with converting your passive viewers into active participants just in a snap of time.<br /> <br />
                  According to a Vidyard study, <strong> personalized videos increase viewer retention by approx 35%,</strong> when compared to standard videos. When people feel emotionally connected with brands they genuinely pay attention for a longer period of time. Not only this they actually initiate to take action. So always remember, emotions are way more than just information and connections are more important than just promotion.
                </p>

                <div className="space32" />
                <h3>Tools & Technology Driving Personalized Video Marketing</h3>
                <div className="space16" />
                <p>
                  All thanks to technology, it made the process of creating personalized videos so easier and more scalable than ever. Their are some of the popular platforms mostly used by people:<br /> <br />

                  <table
                    style={{
                      borderCollapse: "collapse",
                      width: "100%",
                      textAlign: "left",
                    }}
                  >
                    <thead>
                      <tr style={{ backgroundColor: "#d9d2e9" }}>
                        <th style={{ border: "1px solid #000", padding: "20px" }}>Tool</th>
                        <th style={{ border: "1px solid #000", padding: "20px" }}>Key Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>Vidyard</td>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>Personalized marketing + sales videos</td>
                      </tr>
                      <tr>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>Idomoo</td>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>Automated scalable personalization</td>
                      </tr>
                      <tr>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>Loom</td>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>Easy personalized communication</td>
                      </tr>
                      <tr>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>Hippo Video / PersonalizeIt</td>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>CRM + AI personalization</td>
                      </tr>
                        <tr>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>Synthesia</td>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>AI avatars & voice</td>
                      </tr>
                     
                    </tbody>
                  </table>

                   <div className="space32" />
                  <h3>Trending innovations</h3><br />
                  <strong>1.)</strong> You can use interactive videos where viewers choose their path themselves.<br /> <br />
                  <strong>2.)</strong> Try AI avatars & voice cloning for more personalized and natural flow of communication<br /> <br />
                  <strong>3.)</strong> Try creating shoppable personalized videos that are paired with instant purchasing options.<br /> <br />
                  <strong>4.)</strong> Also incorporate predictive content personalization based on the behavioral patterns of your users.
                </p>


                <div className="space32" />
                <h3>Conclusion: Welcome to the Engagement Era</h3>
                <div className="space16" />
                <p>
                  Don’t forget you are living in 2025, here attention is the most valuable currency. To maximise <Link className="auth-plink" href="https://martechspacecastle.com/blogs/roi-of-marketing-consultant"> ROI</Link> you have to leverage personalized video marketing. It transforms boring and flat campaigns into highly conversational campaigns that build genuine relationships and not only focuses on transactions. For more interesting and insightful blogs, stay tuned with us at <Link className="auth-plink" href="https://martechspacecastle.com/"> Martech Space Castle</Link>.
                </p>



                <div className="space40" />
                <div className="tags-social">
                  <div className="tags">
                    <ul className="p-0">
                      <li>Tags:</li>
                      <li>
                        <Link href="">#TechSolution</Link>
                      </li>
                      <li>
                        <Link href="" className="m-0">
                          #BussinessIT
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="social">
                    <ul className="p-0 m-0 d-flex gap-2">
                      <li>Social:</li>
                      {icons.map((item, idx) => {
                        const Icon = item.icon
                        return (
                          <li key={idx}>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="social-bg"
                              style={{ background: item.background }}
                            >
                              <Icon />
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
                <div className="space32" />
                <Row className="author-box">
                  <Col lg={4} md={6}>
                    <div className="space30" />
                    <div className="img1 image-anime">
                      <Image src={AuthImg} alt="Author Images" />
                    </div>
                    <div className="space30" />
                  </Col>
                  <Col lg={8} md={6}>
                    <div className="space30" />
                    <div className="auth-title">
                      <h3> <Link href="/authors/martech-space-castle">MarTech Space Castle</Link></h3>
                      <div className="space16" />
                      <p>
                        Martech Space Castle is one of the leading marketing and technology consulting companies offering insightful knowledge and smarter solutions to empower your businesses. Our insightful blogs are specially designed to offer pro-active strategies along with futuristic perspectives to drive sustainable growth. For more information connect with us on <Link className="auth-plink" href="https://www.facebook.com/MartechSpaceCastle/">Facebook</Link> or <Link className="auth-plink" href="https://www.linkedin.com/company/martech-space-castle/">LinkedIn</Link> .
                      </p>
                    </div>
                    <div className="space30" />
                  </Col>
                </Row>
              </div>
            </Col>
            <SideBar />
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Service
