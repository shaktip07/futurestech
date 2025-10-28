import React from "react";
import { motion } from "framer-motion";

const JobAssuredCourses = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const sectionClass =
    "max-w-5xl mx-auto mb-20 glass rounded-2xl p-8 md:p-10 hover-lift transition-all duration-300";

  const headingClass =
    "text-2xl md:text-3xl font-bold text-foreground mb-6 border-l-4 border-accent pl-4";

  const listClass = "space-y-4 text-foreground/80 list-disc pl-6 leading-relaxed";

  return (
    <div className="min-h-screen bg-gradient-primary text-foreground px-6 md:px-16 py-20">
      {/* Section 1 */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center mb-20"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-foreground relative inline-block">
          Job Assured Courses List
          <span className="absolute left-0 bottom-0 w-full h-1 bg-accent rounded-full"></span>
        </h1>
        <p className="text-foreground/80 leading-relaxed text-base md:text-lg">
          Job oriented courses are gaining popularity as they offer focused
          training on specific skills that are in demand in today's job market.
          These courses are designed to provide practical knowledge and skills
          that are required by employers. Job-oriented courses certification
          training is a great way to enhance your skills and increase your
          employability. we will discuss why you should take a job or
          job-orientede, the advantages of taking a job or job-orientede, why
          job or job-orientedes are more popular, and job opportunities for job
          or job-orientede professionals in 2025.
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        viewport={{ once: true }}
        className={sectionClass}
      >
        <h2 className={headingClass}>
          Why Should You Take a Job-Oriented Course?
        </h2>
        <ul className={listClass}>
          <li>
            <strong>Increase Your Employability:</strong> Taking a job or
            job-orientede can increase your employability by providing you with
            the skills and knowledge required by employers. Employers are always
            looking for candidates who have the right skills and knowledge to
            perform the job.
          </li>
          <li>
            <strong>Stay Competitive:</strong> In today's job market, it is
            important to stay competitive. Taking a job or job-orientede can
            help you stay up-to-date with the latest trends and technologies in
            your field, giving you a competitive edge over others.
          </li>
          <li>
            <strong>Quick Learning:</strong> Job or job-orientedes are designed
            to provide quick learning of the required skills. These courses are
            focused on practical training and provide hands-on experience,
            allowing you to learn faster.
          </li>
          <li>
            <strong>Specialization:</strong> Job or job-orientedes allow you to
            specialize in a particular skill or technology. This specialization
            can help you stand out from others and make you more desirable to
            employers.
          </li>
          <li>
            <strong>Career Growth:</strong> Job or job-orientedes can help you
            in your career growth by providing you with the skills required for
            promotion or better job opportunities.
          </li>
        </ul>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        viewport={{ once: true }}
        className={sectionClass}
      >
        <h2 className={headingClass}>
          Advantages of Taking a Job-Oriented Course
        </h2>
        <ul className={listClass}>
          <li>
            <strong>Practical Knowledge:</strong> Job or job-orientedes are
            designed to provide practical knowledge and skills that are required
            by employers. This knowledge can be immediately applied in the
            workplace.
          </li>
          <li>
            <strong>Hands-on Experience:</strong> Job or job-orientedes provide
            hands-on experience, allowing you to learn by doing. This helps in a
            better understanding of the concepts and improves retention.
          </li>
          <li>
            <strong>Industry Recognition:</strong> Job or job-orientedes are
            recognized by the industry and are often preferred by employers when
            hiring. This recognition can help you stand out from other
            candidates.
          </li>
          <li>
            <strong>Networking:</strong> Job or job-orientedes provide
            opportunities for networking with other professionals in the field.
            This can help in building relationships and finding job
            opportunities.
          </li>
          <li>
            <strong>Flexibility:</strong> Job-oriented courses offer flexibility
            in terms of time and location. You can take these courses online or
            offline and at your own pace.
          </li>
        </ul>
      </motion.div>

      {/* Section 4 */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        viewport={{ once: true }}
        className={sectionClass}
      >
        <h2 className={headingClass}>
          Why Job Oriented Courses are More Popular?
        </h2>
        <ul className={listClass}>
          <li>
            <strong>Increased Demand:</strong> There is an increased demand for
            specific skills in the job market. Job-oriented courses provide
            focused training, making them more popular.
          </li>
          <li>
            <strong>Higher Employability:</strong> Job-oriented courses increase
            employability by providing practical skills that are required by
            employers. This makes them more popular among job seekers.
          </li>
          <li>
            <strong>Cost-Effective:</strong> Job-oriented courses are often
            cost-effective compared to traditional degree programs. This makes
            them accessible to a wider range of individuals.
          </li>
          <li>
            <strong>Faster Learning:</strong> Job-oriented courses provide quick
            learning of specific skills, allowing individuals to enter the job
            market faster.
          </li>
          <li>
            <strong>Industry Recognition:</strong> Recognized by the industry,
            making them valuable to job seekers.
          </li>
        </ul>
      </motion.div>

      {/* Section 5 */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        viewport={{ once: true }}
        className={sectionClass}
      >
        <h2 className={headingClass}>
          Job Opportunities for Professionals in 2025
        </h2>
        <ul className={listClass}>
          <li>
            <strong>Full Stack Developers:</strong> With the increasing demand
            for web applications, full-stack developers will be in high demand
            in 2025. Job or job-orientedes in full stack development can provide
            the skills required for this role.
          </li>
          <li>
            <strong>Digital Marketers:</strong> Digital marketing is becoming
            increasingly important for businesses. Job or job-orientedes in
            digital marketing can provide the skills required for this role.
          </li>
          <li>
            <strong>Data Scientists:</strong> With the increasing use of big
            data, data scientists will be in high demand in 2025. Job or
            job-orientedes in data science can provide the skills required for
            this role.
          </li>
        </ul>
      </motion.div>

      {/* Section 6 */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        viewport={{ once: true }}
        className={sectionClass}
      >
        <h2 className={headingClass}>
          100% Job Guarantee Course Near Me
        </h2>
        <ul className={listClass}>
          <li>
            We offer Job guaranteed courses in Pune, Bangalore, Delhi, Mumbai,
            Hyderabad, Chennai, Hubli, Mysore, Indore, Noida. Building a solid
            and lasting career in tech takes work.
          </li>
          <li>
            Imagine you have all the information you need to pass your technical
            certification exam, but lack the right advice on how to get a 100%
            employment guarantee. We're here to help you with some of the most
            common questions faced by science and engineering students looking
            to pursue a career in IT. A well-known training facility called
            Futures Tech offers "100% Job Guaranteed Courses Near Me" and is
            distinguished by its extensive training programs and dedication to
            the success of its students. To equip students with the knowledge
            necessary to succeed in their chosen disciplines, our college places
            a significant emphasis on practical skills, industrial applicability,
            and practical experience. "Course 100% Employment Guaranteed"
            indicates our confidence in the caliber of the training and the
            assistance with job placement. Students who join in courses not only
            acquire useful knowledge but also are assured of employment chances,
            making them a tempting choice for individuals wishing to launch or
            enhance their careers. You've come to the right place if you're
            looking for a course that guarantees the greatest training for a
            job. Our university gives our sizable student body great care. We
            must exert all of our efforts to prevent their education from being
            wasted. Numerous students have voiced their concerns to us on the
            difficulty of finding a career in IT by 2025.
          </li>
        </ul>
      </motion.div>

      {/* Section 7 - Which Course is in Demand in Bangalore */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        viewport={{ once: true }}
        className={sectionClass}
      >
        <h2 className={headingClass}>
          Which Course is in Demand in Bangalore?
        </h2>
        <p className="text-foreground/80 mb-6 leading-relaxed">
          This city, better known as the "Silicon Valley of India" is a city with thriving technology, innovation and entrepreneurship. Consolidated with an escalating start-up culture, the availability of a robust IT structure demands proficient professionals of many domains. Making a decision to go for an in-demand course is, therefore, a good idea if you want to advance in your career.
        </p>
        <h3 className="text-xl font-semibold text-foreground mb-4">
          Here is a list of the most popular courses as of now being sought in Bangalore.
        </h3>
        <ul className={listClass}>
          <li>
            <strong>Data Science and Analytics:</strong> As most organisations make decisions based on data, data science has become an important discipline. There is a great interest in courses that focus on data science, analytics, and machine learning. These programs prepare learners for careers as Data Scientist, Data Analyst, and Business Intelligence Analyst through learning skills in programming languages including Python, R, SQL and tools such as Tableau and Power BI.
          </li>
          <li>
            <strong>Cloud Computing and DevOps:</strong> Cloud computing is disrupting architectures in IT. Aspiring experts in AWS, Azure, and Google Cloud have something to look forward to in terms of job availability. A cloud computing course may include the idea of virtualization, security and DevOps to equip candidates with skills for Cloud Engineer, DevOps Specialist and System Architect.
          </li>
          <li>
            <strong>Full-Stack Development:</strong> The increasing size, complexity and utilization of web applications have led to an increasing need for skilled full-stack developers. Training in this area includes front-end and back-end programming languages, such as Html, CSS, JavaScript, Node.Js and databases technologies including mongo DB. These courses offer deep insights about constructing whole solutions in web applications.
          </li>
          <li>
            <strong>Cybersecurity:</strong> The reality is the more companies embrace digital solutions for their operations, protecting data from malicious actors has become progressively crucial. IT courses cover the areas of network security, ethical hacking, and compliance, making programs in cybersecurity perfect for folks aspiring to gain knowledge and land jobs as Information Security Analysts and Ethical Hackers.
          </li>
          <li>
            <strong>Digital Marketing:</strong> Internet marketing has opened very huge possibilities to the new age digital marketing. An SEO course plus social media advertising and promotion, Google ads, and content marketing course can open doors to roles like Digital Marketing Manager and Content Strategist.
          </li>
        </ul>
      </motion.div>

      {/* Section 8 - Why Choose Futures Tech Technology */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        viewport={{ once: true }}
        className={sectionClass}
      >
        <h2 className={headingClass}>
          Why Choose Futures Tech Technology?
        </h2>
        <p className="text-foreground/80 leading-relaxed">
          If you're planning to enroll in any of these courses, Futures Technology in Bangalore is your ideal choice. With experienced trainers, practical-focused learning, and industry-recognized certifications, Apponix ensures you gain the skills and confidence to excel in your career. Take the next step toward a successful future by joining one of their in-demand courses today!
        </p>
      </motion.div>
    </div>
  );
};

export default JobAssuredCourses;
