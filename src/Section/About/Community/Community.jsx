import React, { useEffect, useRef, useState } from "react";
import "./Community.css";
import AOS from "aos";
import "aos/dist/aos.css";

const metricsData = [
  { label: "Members Connected", value: 500 },
  { label: "Businesses Launched", value: 120 },
  { label: "Workshops Conducted", value: 85 },
  { label: "Welfare Programs", value: 50 },
];

const CommunitySection = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState(metricsData.map(() => 0));

  // ✅ AOS init
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // ✅ Scroll trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  // ✅ Counter animation
  useEffect(() => {
    if (!visible) return;

    const duration = 2000;

    const intervals = metricsData.map((metric, index) => {
      let start = 0;
      const increment = metric.value / (duration / 16);

      return setInterval(() => {
        start += increment;

        setCounts(prev => {
          const newCounts = [...prev];
          newCounts[index] =
            start >= metric.value ? metric.value : Math.floor(start);
          return newCounts;
        });

        if (start >= metric.value) {
          clearInterval(intervals[index]);
        }
      }, 16);
    });

    return () => intervals.forEach(clearInterval);
  }, [visible]);

  return (
    <section className="community-section-unique" ref={sectionRef}>
      <div className="community-container">
        <h2 data-aos="fade-down">Building Stronger Communities</h2>
        <p data-aos="fade-up" data-aos-delay="100">
          Our cooperative society strengthens communities by connecting members,
          providing training, and supporting sustainable growth initiatives.
          Together, we create a thriving ecosystem.
        </p>

        <div className="community-metrics">
          {metricsData.map((metric, index) => (
            <div
              className="metric"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <h3>
                {counts[index]}
                {metric.value >= 100 ? "+" : "+"}
              </h3>
              <p>{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;