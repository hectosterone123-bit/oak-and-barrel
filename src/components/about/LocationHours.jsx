import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { restaurantInfo } from '../../data/restaurantData';
import SectionTitle from '../shared/SectionTitle';

export default function LocationHours() {
  return (
    <section className="py-20 md:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Visit Us"
          title="Location & Hours"
          alignment="center"
          light
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden h-[400px] bg-dark/50"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1635959626015!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>

          {/* Contact Info & Hours */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Info */}
            <div className="bg-light/5 rounded-2xl p-6 md:p-8">
              <h3 className="font-heading text-xl font-semibold text-light mb-6">
                Contact Information
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <MapPin className="text-secondary" size={20} />
                  </div>
                  <div>
                    <p className="text-light font-medium">Address</p>
                    <p className="text-light/70">{restaurantInfo.address.full}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Phone className="text-secondary" size={20} />
                  </div>
                  <div>
                    <p className="text-light font-medium">Phone</p>
                    <a
                      href={`tel:${restaurantInfo.phone}`}
                      className="text-light/70 hover:text-secondary transition-colors"
                    >
                      {restaurantInfo.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Mail className="text-secondary" size={20} />
                  </div>
                  <div>
                    <p className="text-light font-medium">Email</p>
                    <a
                      href={`mailto:${restaurantInfo.email}`}
                      className="text-light/70 hover:text-secondary transition-colors"
                    >
                      {restaurantInfo.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div className="bg-light/5 rounded-2xl p-6 md:p-8">
              <h3 className="font-heading text-xl font-semibold text-light mb-6 flex items-center gap-2">
                <Clock className="text-secondary" size={24} />
                Hours of Operation
              </h3>
              <ul className="space-y-3">
                {restaurantInfo.hoursDisplay.map((item, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-light/10 last:border-0"
                  >
                    <span className="text-light font-medium">{item.days}</span>
                    <span className="text-light/70">{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
