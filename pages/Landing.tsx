
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Card } from '../components/UI';
import { CheckCircle, Shield, Zap, Clock } from 'lucide-react';

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bgMain">
      <nav className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primaryAccent flex items-center justify-center">
            <span className="text-bgMain font-bold">H</span>
          </div>
          <span className="font-bold text-xl text-primaryAccent">HCMS</span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/login')}>Sign In</Button>
          <Button onClick={() => navigate('/register')}>Register</Button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative px-6 pt-20 pb-32 flex flex-col items-center text-center overflow-hidden">
          <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
            <div className="w-[600px] h-[600px] bg-primaryAccent/30 rounded-full blur-[120px]" />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6 relative z-10"
          >
            Hostel Issues.<br />
            <span className="text-primaryAccent">Resolved Transparently.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-secondary text-lg md:text-xl max-w-2xl mb-10 relative z-10"
          >
            A high-performance digital grievance redressal platform. Report, track, and resolve hostel complaints with real-time updates and seamless delegation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 relative z-10"
          >
<<<<<<< HEAD
            <Button className="px-8 py-4 text-base" onClick={() => navigate('/login')}>Warden Sign In</Button>
            <Button variant="outline" className="px-8 py-4 text-base" onClick={() => navigate('/register')}>Register New Warden</Button>
=======
            <Button className="px-8 py-4 text-base" onClick={() => navigate('/login')}>Admin Portal</Button>
            <Button variant="outline" className="px-8 py-4 text-base" onClick={() => navigate('/register')}>Apply for Access</Button>
>>>>>>> origin/main
          </motion.div>
        </section>

        {/* Features */}
        <section className="px-6 py-20 bg-surface/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16">Core Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon={<Zap className="text-yellow-400" />}
                title="Easy Submission"
                description="One-click complaint filing with category tags and image uploads."
              />
              <FeatureCard
                icon={<Clock className="text-blue-400" />}
                title="Real-time Tracking"
                description="Watch your complaints move through the resolution timeline live."
              />
              <FeatureCard
                icon={<Shield className="text-purple-400" />}
                title="Warden Delegation"
                description="Smart task distribution to specialized maintenance personnel."
              />
              <FeatureCard
                icon={<CheckCircle className="text-green-400" />}
                title="Verified Resolution"
                description="Two-step verification process to ensure issues are truly resolved."
              />
            </div>
          </div>
        </section>

        {/* Workflow */}
        <section className="px-6 py-20 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-16">Administrative Workflow</h2>
          <div className="flex flex-col gap-8">
            <WorkflowStep num="1" title="System Monitoring" desc="View all active hostel complaints in one central dashboard." />
            <div className="w-px h-8 bg-white/10 mx-auto" />
            <WorkflowStep num="2" title="User Management" desc="Control access for wardens and maintenance personnel." />
            <div className="w-px h-8 bg-white/10 mx-auto" />
            <WorkflowStep num="3" title="Resource Allocation" desc="Delegate tasks and monitor resolution efficiency." />
            <div className="w-px h-8 bg-white/10 mx-auto" />
            <WorkflowStep num="4" title="Strategic Analytics" desc="Identify recurring issues and optimize hostel operations." />
          </div>
        </section>
      </main>

      <footer className="px-6 py-10 border-t border-white/5 text-center text-tertiary text-sm">
        <p>&copy; 2023 HCMS Platform. Engineered for excellence.</p>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: any, title: string, description: string }) => (
  <Card className="flex flex-col items-center text-center p-8">
    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="font-bold text-lg mb-3">{title}</h3>
    <p className="text-secondary text-sm leading-relaxed">{description}</p>
  </Card>
);

const WorkflowStep = ({ num, title, desc }: { num: string, title: string, desc: string }) => (
  <div className="flex flex-col md:flex-row items-center gap-6">
    <div className="w-12 h-12 rounded-full border-2 border-primaryAccent flex items-center justify-center text-primaryAccent font-bold shrink-0">
      {num}
    </div>
    <div className="md:text-left">
      <h4 className="font-bold text-xl">{title}</h4>
      <p className="text-secondary">{desc}</p>
    </div>
  </div>
);
