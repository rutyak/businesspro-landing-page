import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Shield, Smartphone, Globe, BarChart, Headphones } from 'lucide-react';

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Zap,
      title: 'Fast Performance',
      description: 'Lightning-fast solutions that keep your business running at peak efficiency.',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security protecting your data and operations 24/7.',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      description: 'Seamless experience across all devices, anywhere, anytime.',
      color: 'from-green-400 to-teal-500',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Connect with customers worldwide with our scalable infrastructure.',
      color: 'from-purple-400 to-pink-500',
    },
    {
      icon: BarChart,
      title: 'Analytics & Insights',
      description: 'Make data-driven decisions with powerful analytics and reporting.',
      color: 'from-red-400 to-pink-500',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Expert support team available round the clock to assist you.',
      color: 'from-indigo-400 to-purple-500',
    },
  ];

  return (
    <section id="services" ref={ref} className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions designed to help your business grow and thrive in the digital age.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}
              >
                <service.icon className="text-white" size={32} />
              </motion.div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              <motion.button
                whileHover={{ x: 5 }}
                className="mt-6 text-blue-600 font-semibold flex items-center gap-2 group"
              >
                Learn more
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
