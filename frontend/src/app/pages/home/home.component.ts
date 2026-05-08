import { Component, OnInit, signal, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AnnonceService } from '../../core/services/annonce.service';
import { AuthService } from '../../core/services/auth.service';
import { Annonce } from '../../core/models/annonce.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, AfterViewInit {
  annonces = signal<Annonce[]>([]);

  ticks = ['Fruits & Légumes','Produits Laitiers','Pain & Pâtisserie','Céréales','Viande & Poisson',
           'Boissons','Épicerie','Alimentation Animale','Fruits & Légumes','Produits Laitiers',
           'Pain & Pâtisserie','Céréales','Viande & Poisson','Boissons','Épicerie','Alimentation Animale'];

  demos = [
    {e:'🍎',t:'Cageots de mangues fraîches',v:'Marché Adjamé',p:'Kouamé',tc:'type-vente',tl:'Vente',pr:'3 500',l:'Adjamé',q:'15 kg',c:'Fruits & Légumes',u:false},
    {e:'🍞',t:'Pain invendu du jour',v:'Boulangerie du Plateau',p:'Aya',tc:'type-don',tl:'Don gratuit',pr:null,l:'Plateau',q:'8 unités',c:'Pain & Pâtisserie',u:true},
    {e:'🥛',t:'Lait frais excédentaire',v:'Ferme Tiassalé',p:'Moussa',tc:'type-vente',tl:'Vente',pr:'1 200',l:'Yopougon',q:'20 L',c:'Produits Laitiers',u:false},
    {e:'🌾',t:'Céréales invendues après récolte',v:'Coopérative Abobo',p:'Fatou',tc:'type-animal',tl:'Animal',pr:'800',l:'Abobo',q:'50 kg',c:'Céréales',u:false},
    {e:'🍊',t:'Oranges fraîches en surplus',v:'Producteur Bouaké',p:'Koffi',tc:'type-vente',tl:'Vente',pr:'2 000',l:'Cocody',q:'30 kg',c:'Fruits & Légumes',u:false},
    {e:'🥩',t:'Découpes de bœuf fraîches',v:'Boucherie Treichville',p:'Ibrahim',tc:'type-vente',tl:'Vente',pr:'5 500',l:'Treichville',q:'8 kg',c:'Viande',u:true},
    {e:'🫙',t:'Conserves de tomates artisanales',v:'Atelier Yopougon',p:'Marie',tc:'type-transform',tl:'Transformation',pr:'1 800',l:'Yopougon',q:'24 unités',c:'Épicerie',u:false},
    {e:'🧃',t:'Jus de gingembre artisanal',v:'Atelier Bingerville',p:'Aminata',tc:'type-vente',tl:'Vente',pr:'1 200',l:'Bingerville',q:'12 L',c:'Boissons',u:false},
  ];

  impacts = [
    {e:'⚖️',n:'12.4 t',l:'de CO2 évité'},
    {e:'🌾',n:'8 500 kg',l:'d\'aliments sauvés'},
    {e:'🍽️',n:'14 200',l:'repas équivalents'},
    {e:'💰',n:'4.2 M F',l:'économisés'},
  ];

  testimonials = [
    {q:'"Grâce à AntiGaspiCI, je valorise mes invendus du soir au lieu de les jeter. En 3 mois, j\'ai économisé plus de 80 000 FCFA et touché de nouveaux clients."',name:'Aya Konan',role:'Restauratrice · Plateau, Abidjan',av:'👩🏾‍🍳',bg:''},
    {q:'"Je trouve chaque semaine des surplus de légumes frais pour mon association. Les familles que nous accompagnons bénéficient de vrais repas équilibrés."',name:'Kouassi Mensah',role:'Directeur ONG · Yopougon',av:'🧑🏾‍💼',bg:'linear-gradient(135deg,#2563eb,#60a5fa)'},
    {q:'"Mes céréales invendues après la récolte alimentent maintenant 3 élevages de la région. Avant, je perdais tout. Maintenant j\'ai un revenu complémentaire fiable."',name:'Moussa Coulibaly',role:'Agriculteur · Bouaké',av:'👨🏿‍🌾',bg:'linear-gradient(135deg,#d97706,#fbbf24)'},
  ];

  typeCss: Record<string,string> = {vente:'type-vente',don:'type-don',alimentation_animale:'type-animal',transformation:'type-transform'};
  typeLabel: Record<string,string> = {vente:'Vente',don:'Don gratuit',alimentation_animale:'Animal',transformation:'Transformation'};
  chatOpen = false;

  constructor(public auth: AuthService, private annonceService: AnnonceService) {}

  ngOnInit() {
    this.annonceService.getAll().subscribe({
      next: res => this.annonces.set(res.data),
      error: ()  => {} // utilise les démos
    });
  }

  ngAfterViewInit() {
    // Scroll reveal
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('visible'); });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

    // Navbar scroll
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('navbar');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  getAnnonceImage(a: Annonce): string {
    if (a.photo_principale?.url) return `http://localhost:8000/storage/${a.photo_principale.url}`;
    return '';
  }

  toggleChat() {
    this.chatOpen = !this.chatOpen;
    const fab = document.getElementById('chat-fab');
    if (fab) fab.textContent = this.chatOpen ? '✕' : '💬';
    if (this.chatOpen) {
      const input = document.getElementById('chat-input') as HTMLTextAreaElement;
      if (input) input.focus();
    }
  }
}
