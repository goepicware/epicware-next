"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { fadeUp } from "./motion";

export default function WhoItsFor() {
  return (
    <section className="bg-[#F6F3EC] py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <motion.div {...fadeUp(0)}>
          <div className="h-full rounded-2xl bg-white border border-[#E3DDCF] p-7">
            <div className="w-9 h-9 rounded-full bg-[#0F7A55]/10 flex items-center justify-center mb-4">
              <Check className="w-4 h-4 text-[#0F7A55]" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-[#111827] text-lg mb-3">Who this is for</h3>
            <p className="text-[#374151] text-[0.95rem] leading-relaxed">
              Local businesses in Singapore and Malaysia with one clear service, a working website,
              a verified Google Business Profile, and an owner who can make decisions and give us
              access within 48 hours.
            </p>
          </div>
        </motion.div>

        <motion.div {...fadeUp(0.08)}>
          <div className="h-full rounded-2xl bg-white border border-[#E3DDCF] p-7">
            <div className="w-9 h-9 rounded-full bg-[#C8321D]/10 flex items-center justify-center mb-4">
              <X className="w-4 h-4 text-[#C8321D]" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-[#111827] text-lg mb-3">Who it is not for</h3>
            <p className="text-[#374151] text-[0.95rem] leading-relaxed">
              Businesses that already come up first for their search, businesses without a website
              we can edit, and anyone looking for a promise that never expires.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
