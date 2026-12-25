export default function About() {
  return (
    <div id="about" className="about--container">
      <h2 className="section--title">About</h2>
      <div className="about--details">
        <div className="summary">
          <p>
            I&apos;m a full-stack web developer with a PhD in Sociology and a
            background in Biomedical Engineering and Development Economics. I
            build and deploy web projects for community organisations, from the
            interface to the database and the self-managed Debian servers they
            run on.
          </p>
          <p>
            I work with React, Next.js, Node.js, PostgreSQL and the Strapi
            headless CMS. My research years taught me to work independently on
            long projects, analyse data and communicate with non-technical
            stakeholders. I work in Portuguese, Spanish, English and Italian.
          </p>
          <p>
            I&apos;m open to job opportunities where I can contribute, learn and
            grow. If you have one that matches my skills and experience,
            don&apos;t hesitate to contact me.
          </p>
        </div>

        <a className="about--contact--link" href="/#contact">
          Contact me
        </a>
        <div className="about--skills">
          <h3>My skills</h3>
          <section>
            <h4>Frontend development</h4>
            <ul>
              <li>HTML</li>
              <li>CSS/Sass</li>
              <li>JavaScript</li>
              <li>TypeScript</li>
              <li>React and React-router</li>
              <li>Next.js</li>
              <li>Git, GitHub and Forgejo</li>
              <li>Responsive Web Design</li>
              <li>UI design with Figma</li>
            </ul>
          </section>
          <section>
            <h4>Backend development</h4>
            <ul>
              <li>PostgreSQL</li>
              <li>Node.js and Express</li>
              <li>Strapi headless CMS</li>
              <li>Supabase</li>
              <li>API design and implementation</li>
            </ul>
          </section>
          <section>
            <h4>Linux and deployment</h4>
            <ul>
              <li>Debian (desktop and server)</li>
              <li>Command line and basic Bash scripting</li>
              <li>nginx</li>
              <li>PM2 process management</li>
              <li>Webhook-based automated deployment</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
