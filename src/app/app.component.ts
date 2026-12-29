import { AfterViewInit, Component, HostListener, OnDestroy } from '@angular/core';

const pages = 'https://ritamsen21.github.io/';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  readonly nav = ['Work','Skills','Experience','About'];
  readonly filters = ['All', 'AI', 'Angular'];
  readonly projects = [
    {name:'Loose Ends', group:'AI', type:'On-device OCR', url:pages+'loose-ends/', mark:'thread', detail:'Turn a chat screenshot into a list of promises. Review deadlines and draft a follow-up without uploading the conversation.'},
    {name:'AI Project Assistant', group:'AI', type:'Groq API', url:pages+'app-agentic-ai/', mark:'agent', detail:'Ask questions about a project in plain English. A Groq-powered assistant helps break the analysis into manageable steps.'},
    {name:'RitamCast', group:'Angular', type:'Angular PWA', url:pages+'RitamCast/', mark:'sun', detail:'See the forecast for your location in a weather app built with Angular and the OpenWeather API.'},
    {name:'Artisan', group:'Angular', type:'Angular storefront', url:pages+'Artisan/', mark:'shop', detail:'Explore a marketplace prototype built from reusable Angular shopping and product components.'},
    {name:'AI Finance Tracker', group:'AI', type:'JavaScript · Chart.js', url:pages+'AI_Finance_Tracker/', mark:'finance', detail:'Track spending by category and see how each purchase changes your monthly budget.'},
    {name:'Bright Smile', group:'Angular', type:'MEAN stack', url:'https://bright-smile-dental-clinic-eight.vercel.app/', mark:'smile', detail:'Book a dental visit through a responsive clinic site with separate patient and practitioner views.'}
  ];
  readonly skills = [
    {name:'Angular & UI engineering', tools:'Angular · TypeScript · RxJS · NgRx · SCSS', info:'I build dashboards that stay responsive as data changes. I use Web Workers for heavy processing, WebSockets for updates and microfrontends for independent releases.'},
    {name:'Agentic AI', tools:'RAG · MCP · OpenAI APIs · Groq · SSE', info:'I connect language models to interfaces that stream results and let people check a proposed action before accepting it. In SignalDesk, retrieval connects a ticket to runbook evidence, and tool calls bring service observations into the investigation.'},
    {name:'Python & backend', tools:'Python · FastAPI · REST · PostgreSQL', info:'I use Python and FastAPI to connect Angular views to backend services, with typed request models, input validation and explicit error responses.'},
    {name:'Quality & delivery', tools:'Jest · Jasmine · Docker · GCP · CI/CD', info:'I test component behavior and use Lighthouse and Core Web Vitals to find performance issues. At CitiusTech, our automated tests covered over 90% of the code.'}
  ];
  filter = 'All';
  readonly petals=Array.from({length:12},(_,i)=>i);
  readonly cases=[
    {id:'CF-01',request:'Monday morning',day:'Mon',min:9,max:11},
    {id:'CF-02',request:'Tuesday afternoon',day:'Tue',min:13,max:17},
    {id:'CF-03',request:'Wednesday morning',day:'Wed',min:9,max:11}
  ];
  caseIndex=0;
  stage=0;
  choose(event:Event){
    this.caseIndex=Number((event.target as HTMLSelectElement).value);
    this.stage=0;
  }
  get proposal(){
    const c=this.cases[this.caseIndex];
    return [{day:'Mon',time:9,free:false},{day:'Mon',time:11,free:true},{day:'Tue',time:14,free:true}]
      .find(s=>s.free && s.day===c.day && s.time>=c.min && s.time<=c.max);
  }
  get plan(){
    const slot=this.proposal;
    if(!slot)return 'No matching slots. Refer this request to a coordinator for a different day.';
    const label=slot.day+' '+slot.time+':00';
    if(this.stage===2)return 'Approved '+label+' in this simulation. No real appointment was booked.';
    return (slot.day==='Mon'?'09:00 is taken. ':'')+label+' is the earliest opening. Approve this change?';
  }
  menu = false;
  dark = false;
  active = '';
  copied = false;
  private observer?: IntersectionObserver;
  private timer?: ReturnType<typeof setTimeout>;
  get shown(){return this.projects.filter(p=>this.filter==='All'||p.group===this.filter)}
  ngAfterViewInit(){
    try {document.documentElement.classList.toggle('dark',localStorage.getItem('darkMode')!=='false')} catch {}
    if ('IntersectionObserver' in window) {
      this.observer=new IntersectionObserver(entries=>{
        for(const e of entries) if(e.isIntersecting){
          e.target.classList.add('seen');
          this.observer?.unobserve(e.target);
        }
      },{rootMargin:'0px 0px -4% 0px'});
      document.querySelectorAll('.reveal').forEach(node=>this.observer!.observe(node));
    } else document.querySelectorAll('.reveal').forEach(n=>n.classList.add('seen'));
    const legacy=location.pathname.split('/').filter(Boolean).pop();
    const target=location.hash.slice(1)|| (legacy==='projects'?'work':legacy);
    if(target && document.getElementById(target)) requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView({behavior:'instant'}));
  }
  @HostListener('window:scroll')
  track(){
    this.active=this.nav.filter(s=>document.getElementById(s.toLowerCase())!.getBoundingClientRect().top<160).pop()||'';
  }
  @HostListener('document:keydown.escape')
  close(){this.menu=false}
  theme(){
    this.dark=document.documentElement.classList.toggle('dark');
    try {localStorage.setItem('darkMode',String(this.dark))}catch{}
  }
  async copy(){
    try {
      await navigator.clipboard.writeText('ritamsen21@gmail.com');
      this.copied=true;
      clearTimeout(this.timer);
      this.timer=setTimeout(()=>this.copied=false,2200);
    } catch {window.location.href='mailto:ritamsen21@gmail.com'}
  }
  ngOnDestroy(){this.observer?.disconnect();clearTimeout(this.timer)}
}

