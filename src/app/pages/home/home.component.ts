import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  currentTestimonial = 0;
  private testimonialInterval: any;
  private scrollAnimationObserver: IntersectionObserver | null = null;

  features = [
    { icon: '📊', title: 'Tableau de bord temps réel', description: 'Visualisez vos émissions en temps réel avec des graphiques interactifs et des alertes personnalisées.' },
    { icon: '🤖', title: 'Recommandations IA', description: 'Recevez des suggestions intelligentes pour réduire votre empreinte carbone efficacement.' },
    { icon: '📄', title: 'Rapports certifiés', description: 'Générez des rapports conformes aux normes ISO 14064 et GHG Protocol en un clic.' },
    { icon: '🔗', title: 'API ouverte', description: 'Intégrez nos données à vos systèmes existants grâce à notre API REST complète.' },
    { icon: '🌍', title: 'Facteurs d\'émission locaux', description: 'Base de données de facteurs d\'émission spécifiques à la France et à l\'Europe.' },
    { icon: '🏆', title: 'Accompagnement expert', description: 'Une équipe d\'experts carbone à votre disposition pour vous guider.' }
  ];

  sectors = [
    { name: 'Transport & Logistique', description: 'Flotte, fret aérien, maritime et routier', icon: '🚛' },
    { name: 'Industrie', description: 'Procédés industriels, chaleur, vapeur', icon: '🏭' },
    { name: 'Énergie', description: 'Électricité, gaz naturel, fioul', icon: '⚡' },
    { name: 'Agriculture', description: 'Élevage, cultures, engrais azotés', icon: '🌾' },
    { name: 'Bâtiment', description: 'Construction, chauffage, climatisation', icon: '🏗️' },
    { name: 'Services', description: 'Bureaux, déplacements, numérique', icon: '💼' }
  ];

  steps = [
    { icon: '📝', title: 'Créez votre compte', description: 'Inscrivez-vous gratuitement en moins de 2 minutes', badge: 'Sans engagement' },
    { icon: '📊', title: 'Remplissez vos données', description: 'Formulaires intelligents adaptés à votre secteur', badge: 'Guidé pas à pas' },
    { icon: '📄', title: 'Obtenez votre rapport', description: 'Bilan carbone complet et recommandations', badge: 'Certifié ISO 14064' }
  ];

  testimonials = [
    { name: 'Sophie Martin', role: 'Directrice RSE, Groupe Lafarge', quote: 'EcoPulse a transformé notre approche du bilan carbone. Interface intuitive et analyses pertinentes.', avatar: 'SM' },
    { name: 'Thomas Remy', role: 'CEO, LogiVert SAS', quote: 'La meilleure plateforme pour calculer et réduire son empreinte carbone. Support excellent.', avatar: 'TR' },
    { name: 'Amira Benali', role: 'Responsable DD, Engie France', quote: 'Conformité GHG Protocol garantie. Les recommandations IA sont très précises.', avatar: 'AB' }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    this.startTestimonialCarousel();
    this.initScrollAnimations();
    this.initParticles();
  }

  ngOnDestroy() {
    if (this.testimonialInterval) clearInterval(this.testimonialInterval);
    if (this.scrollAnimationObserver) this.scrollAnimationObserver.disconnect();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const elements = document.querySelectorAll('[data-aos]');
    elements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight - 100;
      if (isVisible) {
        element.classList.add('aos-animate');
      }
    });
  }

  startTestimonialCarousel() {
    this.testimonialInterval = setInterval(() => {
      this.nextTestimonial();
    }, 5000);
  }

  nextTestimonial() {
    this.currentTestimonial = (this.currentTestimonial + 1) % this.testimonials.length;
  }

  prevTestimonial() {
    this.currentTestimonial = (this.currentTestimonial - 1 + this.testimonials.length) % this.testimonials.length;
  }

  setTestimonial(index: number) {
    this.currentTestimonial = index;
    clearInterval(this.testimonialInterval);
    this.startTestimonialCarousel();
  }

  initScrollAnimations() {
    const options = { threshold: 0.1 };
    this.scrollAnimationObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
        }
      });
    }, options);

    document.querySelectorAll('[data-aos]').forEach(el => {
      this.scrollAnimationObserver?.observe(el);
    });
  }

  initParticles() {
    const canvas = document.getElementById('particles') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      alpha: number;
      velocityX: number;
      velocityY: number;
    }> = [];

    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
        alpha: Math.random() * 0.5,
        velocityX: (Math.random() - 0.5) * 0.5,
        velocityY: (Math.random() - 0.5) * 0.5
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;

        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(78, 202, 134, ${particle.alpha})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

  contactSales() {
    // Rediriger vers page contact ou ouvrir modal
    console.log('Contact sales');
  }
}