class SpecialHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="menu">
        <button class="dropbutton" aria-label="Deschide meniul">
          <span style="font-size:35px; margin-bottom: 7px;">&#9776;</span>
        </button>
        <nav>
          <div class="acasa">
            <a href="./index.html">acasă</a>
          </div>
          <div id="ex" class="exemple">
            <a href="./exemple.html">servicii</a>
          </div>
          <div class="personal">
            <a href="./personal.html">despre noi</a>
          </div>
          <div class="contact">
            <a href="./contact.html">contact</a>
          </div>
        </nav>
      </div>
    `;

    const currentPath =
      window.location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/index';
    this.querySelectorAll('nav a').forEach((link) => {
      const linkPath =
        new URL(link.href).pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/index';
      if (linkPath === currentPath) {
        link.classList.add('active');
        link.parentElement.classList.add('active-nav');
      }
    });
  }
}

class SpecialFooter extends HTMLElement {
  connectedCallback() {
    const year = new Date().getFullYear();
    this.innerHTML = `
      <footer>
        <p>&copy; ${year} DIA.Webdesign</p>
        <div class="email_phone">
          <img src="./symbols/icons8-email-48.png" alt="Email" style="margin-right: 15px;">
          <a href="mailto:info@diawebdesign.com">info@diawebdesign.com</a>
        </div>
        <div class="links">
          <p style="margin-right: 10px; height: fit-content;">Profil Social</p>
          <a href="https://www.linkedin.com/in/petru-demian-b8306262/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Petru Demian">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg" height="25px" alt="LinkedIn" />
          </a>
        </div>
      </footer>
    `;
  }
}

customElements.define('special-header', SpecialHeader);
customElements.define('special-footer', SpecialFooter);