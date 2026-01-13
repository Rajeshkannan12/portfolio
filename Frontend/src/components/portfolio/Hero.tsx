import { useEffect, useState, useRef } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroProps {
  profileImage: string | null;
  onImageUpload: (file: File) => void;
}

const Hero = ({ profileImage, onImageUpload }: HeroProps) => {
  const [displayedText, setDisplayedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = 'Software Engineer (.net Dev)';
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in">
            <p className="font-mono text-accent mb-4">Hi, my name is</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="text-gradient">Rajeshkannan R</span>
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-muted-foreground mb-6">
              <span className="font-mono">
                {displayedText}
                <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} text-accent`}>|</span>
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
              I build exceptional digital experiences. Currently focused on building 
              accessible, human-centered products that make a difference.
            </p>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-8">
              <a
                href="https://github.com/Rajeshkannan12"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-card hover-glow hover:border-accent/50 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-card hover-glow hover:border-accent/50 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:rajesh.000krish@gmail.com"
                className="p-3 glass-card hover-glow hover:border-accent/50 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 glow-accent font-semibold px-8"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </Button>
          </div>

          {/* Profile Image */}
          <div className="flex-1 flex justify-center lg:justify-end animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
            <div
              className="relative group cursor-pointer"
              onClick={handleImageClick}
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-accent to-accent/50 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-accent/30 glass-card">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-secondary">
                    <div className="text-center p-4">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-accent/20 flex items-center justify-center">
                        <span className="text-3xl">📸</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Click to upload photo</p>
                    </div>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
