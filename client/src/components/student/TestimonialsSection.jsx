import React from "react";
import { assets, dummyTestimonial } from "../../assets/assets";

const TestimonialsSection = () => {
  return (
    <div className="pb-16 px-6 md:px-0">
      <h2 className="text-3xl font-semibold text-gray-800">
        Testimonials
      </h2>

      <p className="md:text-base text-gray-500 mt-3">
        Hear from our learners as they share their journeys of transformation,
        success, and how our <br /> platform has made a difference in their
        lives.
      </p>

      <div className="grid grid-cols-auto mt-10 gap-6">
        {dummyTestimonial.map((testimonial, index) => (
          <div
            key={index}
            className="text-sm text-left border border-gray-200 rounded-xl bg-white
                       shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            {/* Header */}
            <div className="flex items-center gap-4 px-5 py-4 bg-gray-50 rounded-t-xl">
              <img
                className="h-12 w-12 rounded-full object-cover border border-gray-200"
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <h1 className="text-base font-semibold text-gray-800">
                  {testimonial.name}
                </h1>
                <p className="text-gray-500 text-sm">
                  {testimonial.role}
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="p-5">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <img
                    className="h-4"
                    key={i}
                    src={
                      i < Math.floor(testimonial.rating)
                        ? assets.star
                        : assets.star_blank
                    }
                    alt=""
                  />
                ))}
              </div>

              <p className="text-gray-600 mt-5">
                {testimonial.feedback}
              </p>
            </div>
            <a className="text-blue-500 underline px-5 "href="#">Read More</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsSection;
