import React from "react";

import styles from "./Contact.module.css";
//import { getImageUrl } from "../../utils";

export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src="https://img.icons8.com/?size=96&id=X0mEIh0RyDdL&format=png" alt="Email icon" />
          <a href="mailto:dendagekishor19@gmail.com">dendagekishor19@gmail.com</a>
        </li>
        <li className={styles.link}>
          <img
            src="https://ouch-prod-var-cdn.icons8.com/du/illustrations/thumbs/WJlq3BYUNo3SAYjQ.webp"
            alt="LinkedIn icon"
          />
          <a href="https://www.linkedin.com/in/kishor-dendage-dk9765/">linkedin.com</a>
        </li>
        <li className={styles.link}>
          <img src="https://ouch-prod-var-cdn.icons8.com/sv/illustrations/thumbs/EXYNdj5mIPm58LzT.webp" alt="Github icon" />
          <a href="https://github.com/Kishor-19">github.com</a>
        </li>
      </ul>
    </footer>
  );
};