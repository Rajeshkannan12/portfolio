import { useRef, useState } from 'react';
import { Mail, FileText, Upload, Check, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface ContactProps {
  resumeFile: { name: string; url: string } | null;
  onResumeUpload: (file: File) => void;
}

const Contact = ({ resumeFile, onResumeUpload }: ContactProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Message sent!',
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === 'application/pdf') {
        onResumeUpload(file);
        toast({
          title: 'Resume uploaded!',
          description: `${file.name} has been uploaded successfully.`,
        });
      } else {
        toast({
          title: 'Invalid file type',
          description: 'Please upload a PDF file.',
          variant: 'destructive',
        });
      }
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-accent">04.</span>
          <h2 className="text-3xl font-bold">Get In Touch</h2>
          <div className="h-px flex-1 bg-border max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact Form */}
          <div className="glass-card p-8">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Mail className="w-5 h-5 text-accent" />
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-secondary/50 border-border focus:border-accent"
                  required
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-secondary/50 border-border focus:border-accent"
                  required
                />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-secondary/50 border-border focus:border-accent min-h-32"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 glow-accent"
              >
                Send Message
              </Button>
            </form>
          </div>

          {/* Resume Upload */}
          <div className="glass-card p-8">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-accent" />
              My Resume
            </h3>

            <div
              className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-accent/50 transition-colors cursor-pointer group"
              onClick={() => fileInputRef.current?.click()}
            >
              {resumeFile ? (
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-accent/20 flex items-center justify-center">
                    <Check className="w-8 h-8 text-accent" />
                  </div>
                  <p className="font-medium">{resumeFile.name}</p>
                  <p className="text-sm text-muted-foreground">Click to replace</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Upload className="w-8 h-8 text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="font-medium">Upload Resume</p>
                  <p className="text-sm text-muted-foreground">PDF files only</p>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
            />

            {resumeFile && (
              <Button
                variant="outline"
                className="w-full mt-4 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                onClick={() => window.open(resumeFile.url, '_blank')}
              >
                <Download className="w-4 h-4 mr-2" />
                Download Resume
              </Button>
            )}

            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">Or reach out directly:</p>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <span className="text-accent">✉</span>
                  rajesh.000krish@gmail.com
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-accent">📍</span>
                  Bangalore, Karnataka.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
