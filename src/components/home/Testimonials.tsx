"use client";

import { Star } from "lucide-react";
const stats = [
  {
    value: "1,000+",
    label: "Students Guided",
  },
  {
    value: "95%",
    label: "Career Clarity",
  },
  {
    value: "50+",
    label: "Career Options",
  },
  {
    value: "98%",
    label: "Student Satisfaction",
  },
];
const testimonials = [
  {
    id: 1,
    name: "Aarav Sharma",
    class: "Class 12 Student",
    
    rating: 5,
    review:
      "The career guidance sessions helped me understand my strengths and choose Computer Science confidently. The roadmap was clear and practical.",
  },
  {
    id: 2,
    name: "Priya Verma",
    class: "Class 10 Student",
  
    rating: 5,
    review:
      "I was confused about Science and Commerce. The counsellor explained every career option with future opportunities. Highly recommended!",
  },
  {
    id: 3,
    name: "Rahul Singh",
    class: "Engineering Aspirant",
    
    rating: 5,
    review:
      "The aptitude assessment and one-on-one counselling gave me confidence. I finally selected the right college and career path.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-700">
           What Our Students Say
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            What Students Say About Us
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Thousands of students have discovered the right career path with
            expert guidance, counselling, and personalised career planning.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-6 rounded-3xl bg-linear-to-r from-teal-600 to-cyan-600 p-8 text-blue-600 lg:grid-cols-4">
            {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                <h3 className="text-3xl font-bold lg:text-4xl">
                    {stat.value}
                </h3>
                <p className="mt-2 text-sm text-teal-100 lg:text-base">
                    {stat.label}
                </p>
                </div>
            ))}
            </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-600 text-xl font-bold text-blue-500">
                {item.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="text-sm text-slate-500">{item.class}</p>
                </div>
              </div>

              <div className="mt-5 flex">
                {[...Array(item.rating)].map((_, index) => (
                  <Star
                    key={index}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="mt-5 leading-7 text-slate-600">
                &quot;{item.review}&quot;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}