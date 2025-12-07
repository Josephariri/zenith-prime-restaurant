/* Color Variables */
:root {
  --navy-blue: #000080; /* Zenith Prime Navy Blue */
  --gold: #FFD700; /* Zenith Prime Gold */
  --light-gray: #f4f4f4;
  --dark-text: #333;
  --white: #ffffff;
}

/* Global Styles */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Poppins', sans-serif;
  line-height: 1.6;
  color: var(--dark-text);
  background-color: var(--light-gray);
}

/* Header & Navigation */
.hero-section {
  background-color: var(--navy-blue);
  color: var(--white);
  padding: 20px 0;
  text-align: center;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('placeholder_hero.jpg'); /* Add a background image for better effect */
  background-size: cover;
  background-position: center;
}

.navbar {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 10px 5%;
  width: 100%;
  /* Position sticky or fixed might be good for a real site */
}

.logo {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--gold);
  letter-spacing: 2px;
}

nav ul {
  list-style: none;
  display: flex;
}

nav ul li {
  margin-left: 25px;
}

nav ul li a {
  color: var(--white);
  text-decoration: none;
  font-weight: 400;
  padding: 5px 10px;
  transition: color 0.3s, border-bottom 0.3s;
}

nav ul li a:hover {
  color: var(--gold);
  border-bottom: 2px solid var(--gold);
}

.hero-content {
  padding: 50px 5%;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.hero-content h2 {
  font-size: 3rem;
  margin-bottom: 10px;
  color: var(--gold);
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
}

.hero-content p {
  font-size: 1.2rem;
  margin-bottom: 30px;
  max-width: 600px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
}

.cta-button {
  background-color: var(--gold);
  color: var(--navy-blue);
  padding: 12px 30px;
  text-decoration: none;
  border-radius: 5px;
  font-weight: 600;
  transition: background-color 0.3s, transform 0.2s;
  border: 2px solid var(--gold);
}

.cta-button:hover {
  background-color: transparent;
  color: var(--gold);
  transform: scale(1.05);
}

/* Product Categories */
main {
  padding: 40px 5%;
}

.product-category {
  margin-bottom: 50px;
  padding: 20px;
  background-color: var(--white);
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.product-category h3 {
  font-size: 2rem;
  color: var(--navy-blue);
  margin-bottom: 20px;
  border-bottom: 3px solid var(--gold);
  display: inline-block;
  padding-bottom: 5px;
}

.product-list {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
}

.product-card {
  flex: 1 1 calc(33% - 30px); /* 3 items per row, adjust for tablet/mobile */
  min-width: 280px;
  background-color: var(--light-gray);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.product-card h4 {
  color: var(--navy-blue);
  padding: 10px 15px 5px;
  font-size: 1.25rem;
}

.product-card p {
  padding: 0 15px 15px;
  font-size: 0.95rem;
  color: var(--dark-text);
}

/* Action Buttons */
.actions {
  padding: 10px 15px 15px;
  display: flex;
  gap: 10px;
}

.actions button {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s, opacity 0.3s;
}

.actions button:first-child { /* Order Now button */
  background-color: var(--navy-blue);
  color: var(--gold);
}

.actions button:first-child:hover {
  background-color: #001f3f; /* Darker Navy */
}

.share-btn { /* Share on WhatsApp button */
  background-color: #25D366; /* WhatsApp Green */
  color: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
}

.share-btn i {
  margin-right: 5px;
}

.share-btn:hover {
  opacity: 0.85;
}

/* Footer */
footer {
  background-color: var(--navy-blue);
  color: var(--white);
  text-align: center;
  padding: 20px 5%;
  font-size: 0.9rem;
}

footer p:first-child {
  margin-bottom: 5px;
  color: var(--gold);
}

/* Media Queries for Responsiveness */
@media (max-width: 768px) {
  .navbar {
      flex-direction: column;
      text-align: center;
  }

  nav ul {
      margin-top: 15px;
      justify-content: center;
  }

  nav ul li {
      margin: 0 10px;
  }

  .hero-content h2 {
      font-size: 2.5rem;
  }

  .product-list {
      justify-content: center;
  }

  .product-card {
      flex: 1 1 100%; /* Stack cards on mobile */
  }
}