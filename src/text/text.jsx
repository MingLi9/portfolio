import { Link } from 'react-router-dom';

export const AboutTitle1 = "Nice to meet you";
export const AboutTitle2 = "Check out my work";
export const AboutTitle3 = "Hobbies and Interests";

export const AboutText1 = () => (
  <p>
    Welcome to my website. My name is <span><mark >Ming Li Janssen</mark></span>,
    and I call Venray in the Netherlands my home. Take a look around and see the projects
    I have been working on. I am passionate about being creative, stretching from my music
    background to my current focus on to the intricate details of <mark>Software Engineering</mark>
    and helping friends and colleagues with <mark>UX/UI design</mark>. My toolbox includes
    a wide variety of languages and tools like Java, C#, React, Kubernetes, Figma.
  </p>
);

export const AboutText2 = () => (
  <p>
    I am driven by <mark>curiosity</mark> and a desire to create, constantly seeking new challenges and opportunities to learn.
    When you explore <Link to="/projects" className="font-semibold text-[#6f02c6] hover:text-opacity-75 transition-opacity duration-300">my projects</Link>, you will find a blend of creativity and technical expertise in various domains,
    from Software Engineering, design, to hardware. I am always looking for ways to improve and expand my skill set,
    and I am eager to take on new projects that push the boundaries of what I can achieve.
    I am wholly dedicated to my craft, always aiming to deliver nothing less than excellence and push <mark>beyond 100% </mark>
    in every project. Check out my resume and see my skills, educational background and contact info.
  </p>
);

export const AboutText3 = () => (
  <p>
    Beyond Software Engineering, I love to capture moments and <mark>exploring new places.</mark> My <Link to="/hobbies" className="font-semibold text-[#6f02c6] hover:text-opacity-75 transition-opacity duration-300">Hobbies </Link>page shows images of vacations/holidays, friends, nature, myself, and more.
    It is a glimpse <mark> into my world</mark> outside of work, where I find inspiration and joy in everyday moments.
    Take a peek and get to know me better! For a more information about me, take a look at my socials.
  </p>
);

export const AboutImgText1 = "Venray - Netherlands";
export const AboutImgText2 = "New Year's Eve - Netherlands";
export const AboutImgText3 = "Mazda MX-5 NB (Miata)";


export const ProjectTitle1 = "Suara Cloud";
export const ProjectTitle2 = "Modular Audio Controller";
export const ProjectTitle3 = "soulaimanmeskini.nl";

export const ProjectImgText1 = "Fontys project";
export const ProjectImgText2 = "Own project";
export const ProjectImgText3 = "Technical assistant";

export const ProjectText1 = () => (
  <p>
    During a school project, I worked on an idea that I worked on earlier during my study.
    This project was a spotify-like web application. Although the idea is not new, it was
    a great way to learn about various technologies like bach-loading, microservices, and
    using different files like mp3. With this project my goal was to develop a proprietary
    music streaming platform for Suara that offers a cost-effective alternative to existing
    platforms such as Spotify and SoundCloud.
  </p>
);

export const ProjectText2 = () => (
  <p>
    My very own practical project, the Modular Audio Controller. I wanted to be able to adjust
    the volume of the volume channels within Windows. Normaly you can only adjust the volume by
    opening the volume mixer, but I wanted to be able to adjust the volume without having to
    switch between applications. Especially when gaming, I wanted to be able to adjust the volume
    of all active applications seperately. There are already available products but they are
    to expecsive for me so I went to make my own.
  </p>
);

export const ProjectText3 = () => (
  <p>
    <p>
      During my study at Gilde opleidingen and Fontys, I have been involved in various projects,
      including the development of the portfolio website for my friend Soulaiman Meskini. This
      project was a great opportunity for me to apply my skills and knowledge in a real-world
      setting. He made the designs and I tought him how he could aproach the challenges he created.
      Needless to say, we worked together to create a visually appealing and user-friendly website
      that effectively showcases his work and achievements. The project was a great success,
      so much so that I could reuse the base code for my own portfolio website.
    </p>
    <a
      href="https://soulaimanmeskini.nl"
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-[#6f02c6] hover:text-opacity-75 transition-opacity duration-300"
    >
      Soulaimanmeskini.nl
    </a>
  </p >
);