import { useLayoutEffect, useMemo } from 'react';
import { motion, useAnimation } from 'framer-motion';
import ProjectTemplate from './projectsections/ProjectTemplate';
import { ProjectTitle1, ProjectTitle2, ProjectTitle3, ProjectText1, ProjectText2, ProjectText3 } from '../text/text';
import Footer from '../components/navigation/Footer';
import PropTypes from 'prop-types';

// Image imports
import SuaraCloudLogo from '../assets/project/SuaraCloudLogo.png';
import Kubernetes from '../assets/project/Kubernetes.png';

import Modue from '../assets/project/Modue.png';
import ModularAudioController from '../assets/project/MAC.jpg';

import Soulaiman from '../assets/project/Soulaiman.webp';
import Ming from '../assets/about/profilepicture1.jpg';

const SuaraCloud = [
  { src: SuaraCloudLogo, alt: 'Suara Cloud logo' },
  { src: Kubernetes, alt: 'Kubernetes logo' }
];
const RubyImages = [
  { src: ModularAudioController, alt: 'ModularAudioController' },
  { src: Modue, alt: 'Modue example' }
];
const Soulaimanmeskini_nl = [
  { src: Soulaiman, alt: 'Lead & Designer' },
  { src: Ming, alt: 'Technical support' }
];

const Projects = ({ scrollRef }) => {
  const firstControl = useAnimation();
  const secondControl = useAnimation();
  const thirdControl = useAnimation();
  const controlsArray = useMemo(
    () => [firstControl, secondControl, thirdControl],
    [firstControl, secondControl, thirdControl]
  );

  useLayoutEffect(() => {
    const observerOptions = {
      root: scrollRef.current,
      threshold: 0.1
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        const { target, isIntersecting } = entry;
        const index = parseInt(target.dataset.index, 10);
        const control = controlsArray[index];
        if (isIntersecting) {
          control.start({ opacity: 1 });
        } else {
          control.start({ opacity: 0 });
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = document.querySelectorAll('.project-section');
    sections.forEach((section, index) => {
      section.dataset.index = index;
      observer.observe(section);
    });

    return () => sections.forEach((section) => observer.unobserve(section));
  }, [controlsArray, scrollRef]);

  const projectData = [
    { images: SuaraCloud, title: ProjectTitle1, text: ProjectText1 },
    { images: RubyImages, title: ProjectTitle2, text: ProjectText2 },
    { images: Soulaimanmeskini_nl, title: ProjectTitle3, text: ProjectText3 }
  ];

  return (
    <div
      className="relative h-screen w-screen md:snap-y md:snap-mandatory overflow-y-scroll scroll-container"
      ref={scrollRef}
    >
      {projectData.map((data, index) => (
        <motion.section
          key={index + "projcet"}
          id={`section${index + 1}`}
          className="project-section h-full w-full md:snap-center flex justify-center items-center"
          initial={{ opacity: 0 }}
          animate={controlsArray[index]}
          transition={{ duration: 0.7 }}
        >
          <ProjectTemplate
            images={data.images}
            title={data.title}
            text={data.text}
            imgStyles={{ width: '80%' }}
            videoStyles={{ width: '80%', height: 'auto' }}
          />
        </motion.section>
      ))}
      <div className="footer w-full md:hidden">
        <Footer />
      </div>
    </div>
  );
};

Projects.propTypes = {
  scrollRef: PropTypes.object.isRequired,
};

export default Projects;
