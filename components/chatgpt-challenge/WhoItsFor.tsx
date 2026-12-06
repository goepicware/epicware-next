"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";

export default function WhoItsFor() {
  return (
    <section className="bg-[#F6F3EC] py-20 lg:py-28">
      <div className="max-w-2xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-10">
        <motion.div {...fadeUp(0)}>
          <h3 className="font-display font-bold text-[#111827] text-lg mb-3">Who this is for</h3>
          <p className="text-[#374151] text-[0.95rem] leading-relaxed">
            Local businesses in Singapore and Malaysia with one clear service, a working website,
            a verified Google Business Profile, and an owner who can make decisions and give us
            access within 48 hours.
          </p>
        </motion.div>

        <motion.div {...fadeUp(0.08)}>
          <h3 className="font-display font-bold text-[#111827] text-lg mb-3">Who it is not for</h3>
          <p className="text-[#374151] text-[0.95rem] leading-relaxed">
            Businesses that already come up first for their search, businesses without a website
            we can edit, and anyone looking for a promise that never expires.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
