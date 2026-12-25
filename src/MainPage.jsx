import React from 'react';
import DeferredSection from './components/DeferredSection';
import Nav from './components/nav/Nav';
import Home from './components/home/Home';
import SocialSidebar from './components/social/SocialSidebar';

const loadAbout = () => import('./components/about/About');
const loadProjects = () => import('./components/project/Project');
const loadExperience = () => import('./components/experience/Experience');
const loadContact = () => import('./components/contact/Contact');
const About = React.lazy(loadAbout);
const Project = React.lazy(loadProjects);
const Experience = React.lazy(loadExperience);
const Contact = React.lazy(loadContact);

export default function MainPage({ sections }) {
  return (
    <>
      <Nav />
      <SocialSidebar />
      <main>
        <Home />
        <DeferredSection html={sections?.about} load={loadAbout}>
          <About />
        </DeferredSection>
        <DeferredSection html={sections?.projects} load={loadProjects}>
          <Project />
        </DeferredSection>
        <DeferredSection html={sections?.experience} load={loadExperience}>
          <Experience />
        </DeferredSection>
        <DeferredSection html={sections?.contact} load={loadContact}>
          <Contact />
        </DeferredSection>
      </main>
    </>
  );
}
