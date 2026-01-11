# 📚 Library Book Recommendation System

A modern, responsive web application for browsing and purchasing books across multiple genres. Built with HTML, CSS, and JavaScript, featuring an elegant glassmorphism design and smooth user interactions.

![Library Book Recommendation System](./assets/preview.png)

## 🌟 Features

- **Multi-Genre Book Catalog**: Browse books across 15+ categories including Adventure, Thriller, Romantic, Comedy, Fantasy, Science Fiction, and more
- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **User Authentication**: Login and registration system with glassmorphism UI
- **Shopping Cart Integration**: Add books to cart with visual feedback
- **Smooth Navigation**: Fixed sidebar navigation with smooth scrolling to categories
- **Modern UI/UX**: 
  - Glassmorphism effects
  - Hover animations and transitions
  - Clean, intuitive interface
  - Professional color scheme

## 🚀 Live Demo

[View Live Demo](#) <!-- Add your deployed link here -->

## 📸 Screenshots

### Home Page
![Home Page](./assets/screenshots/home.png)

### Product Catalog
![Product Catalog](./assets/screenshots/catalog.png)

### Login Interface
![Login](./assets/screenshots/login.png)

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox, animations, and glassmorphism effects
- **JavaScript**: Interactive features and form handling
- **Font Awesome**: Icon library
- **Ionicons**: Modern icon set
- **Google Fonts**: Poppins font family

## 📁 Project Structure

```
library/
├── index.html              # Landing page with authentication
├── product.html            # Main product catalog page
├── css/
│   └── styles.css         # Separated stylesheets
├── js/
│   └── main.js            # JavaScript functionality
├── images/                 # Book cover images
│   ├── Adventure/
│   ├── Thriller/
│   ├── Romantic/
│   └── Comedy/
├── assets/                 # Documentation assets
│   └── screenshots/
└── README.md              # Project documentation
```

## 🎯 Key Functionalities

### 1. User Authentication
- Login form with email validation
- Registration form with terms acceptance
- Password recovery option
- Smooth form transitions

### 2. Product Browsing
- 15+ book categories
- Fixed sidebar navigation
- Smooth scroll to sections
- Hover effects on book cards

### 3. Shopping Features
- Price display for each book
- Shopping cart icon integration
- Buy button for each product
- Visual feedback on interactions

## 💻 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/library-book-recommendation.git
   ```

2. **Navigate to project directory**
   ```bash
   cd library-book-recommendation
   ```

3. **Open in browser**
   ```bash
   # Simply open index.html in your preferred browser
   # Or use a local server:
   npx serve
   ```

## 🎨 Design Highlights

- **Glassmorphism Effect**: Modern frosted glass aesthetic for forms
- **Responsive Layout**: Adapts to all screen sizes
- **Smooth Animations**: CSS transitions for better UX
- **Color Palette**: Professional blue and green accent colors
- **Typography**: Poppins font for clean, modern look

## 🔧 Customization

### Adding New Books
Edit `product.html` and add new book entries:

```html
<div class="image-holder">
    <a href="#">
        <img src="./images/your-book.jpg" alt="Book Title">
    </a>
    <div class="desc">
        Price : 299
        <br>
        <i class="fa fa-shopping-cart" aria-hidden="true"></i>
        <button>Buy</button>
    </div>
</div>
```

### Adding New Categories
1. Add category link in sidebar navigation
2. Create new section with category ID
3. Add book items following the existing structure

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🚀 Future Enhancements

- [ ] Backend integration for user authentication
- [ ] Database for book inventory
- [ ] Shopping cart functionality with checkout
- [ ] Book search and filter options
- [ ] User reviews and ratings
- [ ] Wishlist feature
- [ ] Payment gateway integration
- [ ] Admin panel for book management

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)
- Portfolio: [yourwebsite.com](https://yourwebsite.com)

## 🙏 Acknowledgments

- Book cover images from [source]
- Icons from Font Awesome and Ionicons
- Inspiration from modern e-commerce platforms

## 📞 Contact

For any queries or suggestions, feel free to reach out:
- Email: your.email@example.com
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)

---

⭐ If you found this project helpful, please give it a star!
