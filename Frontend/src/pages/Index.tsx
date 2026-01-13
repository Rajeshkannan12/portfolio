import { useState } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { useAccentColor } from '@/hooks/useAccentColor';
import Header from '@/components/portfolio/Header';
import Hero from '@/components/portfolio/Hero';
import About from '@/components/portfolio/About';
import Skills from '@/components/portfolio/Skills';
import Projects from '@/components/portfolio/Projects';
import Contact from '@/components/portfolio/Contact';
import Footer from '@/components/portfolio/Footer';

const Index = () => {
  const { theme, toggleTheme } = useTheme();
  const { accentColor, setAccentColor, accentColors } = useAccentColor();
  
  const [profileImage, setProfileImage] = useState<string | null>(() => {
    return localStorage.getItem('portfolio-profile-image');
  });

  const [resumeFile, setResumeFile] = useState<{ name: string; url: string } | null>(() => {
    const saved = localStorage.getItem('portfolio-resume');
    return saved ? JSON.parse(saved) : null;
  });

  const handleProfileImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setProfileImage(base64);
      localStorage.setItem('portfolio-profile-image', base64);
    };
    reader.readAsDataURL(file);
  };

  const handleResumeUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const resumeData = {
        name: file.name,
        url: reader.result as string,
      };
      setResumeFile(resumeData);
      localStorage.setItem('portfolio-resume', JSON.stringify(resumeData));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        accentColors={accentColors}
        setAccentColor={setAccentColor}
        currentAccent={accentColor}
      />
      <main>
        <Hero
          profileImage={profileImage}
          onImageUpload={handleProfileImageUpload}
        />
        <About />
        <Skills />
        <Projects />
        <Contact
          resumeFile={resumeFile}
          onResumeUpload={handleResumeUpload}
        />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
