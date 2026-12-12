const K=1e3,M=1e6;
// Cada módulo = um "emprego". Mesmo layout, conteúdo diferente.
window.MODULES={
 cars:{id:"cars",icon:"🚗",title:"Vendedor de Carros",sub:"Revenda carros e suba de liga",
  labels:{market:"Mercado de Veículos",kicker:"01 / OPERAÇÃO",unit:"carro",units:"carros",client:"CLIENTE",buy:"Comprar",sell:"Vender",stockEmpty:"Estoque vazio",pass:"CarPass"},
  types:["Esportivo","Cupê","SUV","Sedã","Conversível","Clássico"],
  catalog:[["Mazda MX-5 Miata NA","Clássico",85*K],["Honda Civic Si","Sedã",190*K],["BMW 420i Gran Coupé","Cupê",330*K],["Jeep Compass","SUV",210*K],["Porsche 718 Cayman","Esportivo",640*K],["Audi A5 Cabrio","Conversível",520*K],["Ford Mustang GT","Cupê",480*K],["Toyota Corolla Cross","SUV",190*K],["Mercedes C300","Sedã",370*K],["Chevrolet Opala SS 76","Clássico",160*K],["McLaren 750S","Esportivo",4.9*M],["McLaren 765LT","Cupê",5.3*M],["Ferrari 812 GTS","Conversível",5.9*M],["Rolls-Royce Wraith","Cupê",5.72*M],["Rolls-Royce Cullinan","SUV",9.5*M],["Lamborghini Urus","SUV",3.8*M]],
  rent:false},
 realestate:{id:"realestate",icon:"🏠",title:"Corretor de Imóveis",sub:"Compre, revenda, alugue e construa",
  labels:{market:"Mercado Imobiliário",kicker:"02 / PORTFÓLIO",unit:"imóvel",units:"imóveis",client:"CLIENTE",buy:"Comprar",sell:"Vender",stockEmpty:"Carteira vazia",pass:"ImóvelPass"},
  types:["Casa","Apartamento","Terreno","Salão"],
  catalog:[["Terreno 250m² – Bairro Novo","Terreno",90*K],["Terreno 600m² – Condomínio","Terreno",320*K],["Terreno 2.000m² – Avenida","Terreno",1.4*M],["Casa Popular 2 quartos","Casa",210*K],["Casa 3 suítes com piscina","Casa",890*K],["Mansão Alphaville","Casa",6.2*M],["Studio Centro","Apartamento",160*K],["Apto 2 quartos Zona Sul","Apartamento",480*K],["Cobertura Duplex Vista Mar","Apartamento",3.9*M],["Salão Comercial 60m²","Salão",350*K],["Loja de Esquina","Salão",760*K],["Galpão Logístico","Salão",2.6*M]],
  rent:true,
  builds:[{n:"Casa Popular",type:"Casa",lvl:1,cost:120*K,val:230*K,t:20},{n:"Sobrado Moderno",type:"Casa",lvl:2,cost:300*K,val:620*K,t:35},{n:"Salão Comercial",type:"Salão",lvl:3,cost:260*K,val:640*K,t:40},{n:"Prédio de 8 Aptos",type:"Apartamento",lvl:4,cost:1.6*M,val:3.8*M,t:70},{n:"Mansão Premium",type:"Casa",lvl:6,cost:2.8*M,val:7.5*M,t:90},{n:"Torre Comercial",type:"Salão",lvl:8,cost:9*M,val:26*M,t:140}]}
};
window.MODULES.builder={id:"builder",icon:"🏗️",title:"Construtora",sub:"Desbloqueia com R$ 2 mi de patrimônio",unlock:2e6,noTerr:true,
  labels:{market:"Terrenos e Obras",kicker:"03 / EMPRESA",unit:"terreno",units:"imóveis",client:"COMPRADOR",buy:"Comprar",sell:"Vender",stockEmpty:"Nada pronto para vender",pass:"ObraPass"},
  types:["Terreno","Casa","Apartamento","Salão"],
  catalog:[["Terreno 300m² – Loteamento","Terreno",110*K],["Terreno 800m² – Bairro Nobre","Terreno",450*K],["Terreno 3.000m² – Rodovia","Terreno",1.9*M],["Terreno 10.000m² – Polo Industrial","Terreno",6.5*M]],
  rent:false,
  builds:[{n:"Casa Popular",type:"Casa",lvl:1,cost:100*K,val:240*K,t:15},{n:"Sobrado Moderno",type:"Casa",lvl:2,cost:260*K,val:650*K,t:25},{n:"Salão Comercial",type:"Salão",lvl:3,cost:230*K,val:660*K,t:30},{n:"Condomínio de Casas",type:"Casa",lvl:5,cost:3*M,val:8.5*M,t:60},{n:"Prédio de 8 Aptos",type:"Apartamento",lvl:4,cost:1.4*M,val:3.9*M,t:50},{n:"Torre Residencial",type:"Apartamento",lvl:7,cost:8*M,val:24*M,t:90},{n:"Shopping Center",type:"Salão",lvl:10,cost:40*M,val:130*M,t:150}]};
window.FIRST=["Leandro","Rodrigo","Ana","Wesley","Renan","Emanuelle","Júlio","Gustavo","Daniel","César","Heitor","Marina","Paula","Bruno","Camila","Thiago"];
window.LAST=["Pereira","Cunha","Andrade","Fernandes","Medeiros","Barros","Vieira","Gomes","Castro","Soares Moura","Mendes Martins","Lopes","Freitas","Ribeiro"];
window.BOTS=[["dibless",18.5e9,14],["Silva Prime",12.5e9,13],["Inevitável",72.5e9,17],["fabianolacir",886e6,8],["renanmachado",399e6,7],["francelio415",1.99e6,2],["Garage Zero",5.2e6,4],["Ágata Imóveis",44e6,6]];
