# Alex Johnson - Software Engineer Portfolio

A modern, responsive portfolio website built with Next.js, featuring a unique hexagonal design theme and smooth animations.

## 🚀 Features

- **Modern Design**: Clean, geometric hexagonal theme with professional aesthetics
- **Responsive Layout**: Optimized for all devices from mobile to desktop
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **Accessibility**: ARIA labels, keyboard navigation, and semantic HTML
- **SEO Optimized**: Meta tags, Open Graph, and Schema.org structured data
- **Performance**: Optimized images, fonts, and code splitting

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Space Grotesk & DM Sans (Google Fonts)

## 📁 Project Structure

\`\`\`
├── app/
│   ├── layout.tsx          # Root layout with SEO and fonts
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles and design tokens
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── hero.tsx            # Hero section
│   ├── about.tsx           # About section
│   ├── skills.tsx          # Skills with progress circles
│   ├── projects.tsx        # Project showcase
│   ├── experience.tsx      # Work experience timeline
│   ├── education.tsx       # Education background
│   ├── contact.tsx         # Contact form and info
│   ├── navigation.tsx      # Sticky navigation
│   ├── hexagon-card.tsx    # Reusable hexagon-themed card
│   └── hexagon-pattern.tsx # Animated background pattern
├── data/
│   └── projects.json       # Project and skills data
└── README.md
\`\`\`

## 🎨 Design System

### Color Palette
- **Primary**: Deep Blue (#1e3a8a) - Headers and key elements
- **Accent**: Warm Amber (#d97706) - Hover effects and CTAs
- **Neutrals**: White, Light Amber (#fef9c3), Dark Gray (#374151)

### Typography
- **Headings**: Space Grotesk (Bold)
- **Body Text**: DM Sans (Regular)

### Components
- Hexagonal cards with subtle shadows and hover effects
- Circular progress indicators for skills
- Animated hexagon background pattern
- Responsive navigation with active section highlighting

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/alexjohnson/portfolio.git
   cd portfolio
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Personal Information
Update the content in each component file:
- `components/hero.tsx` - Name and title
- `components/about.tsx` - Personal bio and journey
- `components/contact.tsx` - Contact information and social links

### Projects and Skills
Edit `data/projects.json` to add your own projects and skills:

\`\`\`json
{
  "projects": [
    {
      "title": "Your Project",
      "description": "Project description",
      "technologies": ["Tech1", "Tech2"],
      "github": "https://github.com/username/repo",
      "demo": "https://your-demo.com"
    }
  ],
  "skills": [
    {
      "name": "Skill Name",
      "level": 85,
      "category": "Category",
      "yearsOfExperience": 3
    }
  ]
}
\`\`\`

### Styling
Modify design tokens in `app/globals.css`:
- Colors: Update CSS custom properties in `:root`
- Fonts: Change font imports in `app/layout.tsx`
- Spacing: Adjust Tailwind classes throughout components

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Deploy with Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect Next.js and deploy

3. **Custom Domain** (Optional)
   - Add your custom domain in Vercel dashboard
   - Update DNS settings as instructed

### Alternative Deployment Options
- **Netlify**: Connect GitHub repo and deploy
- **AWS Amplify**: Use AWS hosting services
- **Self-hosted**: Build and deploy to your own server

## 📱 Mobile Responsiveness

The portfolio is fully responsive with:
- **Mobile**: Stacked layout, touch-friendly navigation
- **Tablet**: Optimized grid layouts and spacing  
- **Desktop**: Full sidebar navigation and multi-column layouts

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly content
- High contrast color ratios
- Focus indicators

## 🔍 SEO Features

- Meta tags for title, description, keywords
- Open Graph tags for social sharing
- Schema.org structured data (Person, JobTitle, Skills)
- Semantic HTML for better crawling
- Optimized images with alt text

## 📊 Performance Optimizations

- Next.js automatic code splitting
- Optimized Google Fonts loading
- Lazy loading for animations
- Compressed images and assets
- Minimal JavaScript bundle size

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

Alex Johnson - alex.johnson@email.com

Project Link: [https://github.com/alexjohnson/portfolio](https://github.com/alexjohnson/portfolio)

---

Built with ❤️ using Next.js and deployed on Vercel
