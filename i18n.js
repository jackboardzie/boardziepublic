// i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  lng: "en", // Default language
  fallbackLng: "en",
  debug: false, // Set to true for development

  // Add language resources
  resources: {
    en: {
      translation: {
        homepage_front_heading:
          "Affordable Billboard Rentals – Search, Compare, and Advertise",
        line_below_heading_home_hero:
          "Discover prime advertising locations at exclusive deals",
        best_price_gurrante: "Best Price Guarantee",
        Easy_Quick_Booking: "Easy & Quick Booking",
        Customer_Care_24: "Customer Care 24/7",
        car_rental_in: "Billboard Rentals In",
        Register: "My Bookings",
        Car_Rental_at: "Billboard Rental At",
        rental_agencies_either_onsite_or_off_the_air_hub:
          "Billboard providers either on-site or off prime locations",
        manageBooking: "Manage Booking",
        Book_car_rental_at: "Book Billboard Rental At",
        airport_from_one_of_the: "prime locations from one of the",
        Car_Rental_Companies_Executing_in:
          "Billboard Rental Companies Operating in",
        Top: "Top",
        Why_Choose_Us: "Why Choose Us",
        Most_Popular_Car_Rental_in: "Most Popular Billboard Rentals in",
        most_popular: "Most Popular",
        Popular_Car_Rental_Groups: "Popular Billboard Categories",
        Nearby_Car_Rentals: "Nearby Billboard Rentals",
        FAQs_about: "FAQs about",
        Main_Destinations: "Top Locations",
        special_offers: "Special Offers",
        special_offers_p:
          "These popular advertising locations have a lot to offer",
        special_offers_1: "Best Strategies for Your Ad Campaign",
        special_offers_2: "Let your brand shine \n Book a billboard today",
        special_offers_3: "Up to 70% Discount!",
        Popular_Destinations: "Popular Billboards Locations",
        Experiences: "Success Stories",
        Overheard_from_Travelers: "What Our Clients Say",
        get_inspirateion: "Get inspiration for your next ad campaign",
        destination_we_love: "Billboard Locations We Love",
        testimonial_q_1: "Can I edit my booking?",
        testimonial_c_1:
          "You can change your booking through the Manage Booking section of our website. Once logged in, use the 'Jump to' section to go to the respective sections you want. Here you can request a name change, add optional extras, change billboard location, dates, or update your ad details.",
        testimonial_q_2: "What do I need to book a billboard?",
        testimonial_c_2:
          "To secure a billboard, you may need:\n 1. A valid payment method.\n 2. Ad content meeting our guidelines.\n 3. Selection of billboard type and location.\n 4. Any additional permits if required in specific locations.",
        testimonial_q_3: "Can I change the dates or location of my booking?",
        testimonial_c_3:
          "Yes, you can change the booking details by going to the Manage Booking section of our website. Use the 'Jump to' section and select 'Location' or 'Booking Date', then use the 'Edit' option to make changes. Modifications are subject to availability.",
        testimonial_q_4: "Can I get a discount for early removal of my ad?",
        testimonial_c_4:
          "Unfortunately, we are unable to offer refunds for unused days if your ad is removed earlier than originally scheduled. All billboard rentals are reserved for the full rental period.",
        testimonial_q_5: "Can I request a digital billboard?",
        testimonial_c_5:
          "Yes. When making a booking, you can use our search filters to display digital billboards only.",
        newslettter_heading: "Your Advertising Journey Starts Here",
        newsletter_para: "Sign up and we’ll send the best deals to you",
        best_car_rent: "Find the best billboard rental deals at",
        with_top_car: "with top advertising companies and locations at",
        book_now_with: "Book now with",
      },
    },
    es: {
      translation: {
        homepage_front_heading:
          "Alquiler de Autos Baratos - Buscar, Comparar y Ahorrar",
        line_below_heading_home_hero:
          "Descubre lugares increíbles con ofertas exclusivas",
        best_price_gurrante: "Mejor precio garantizado",
        Easy_Quick_Booking: "Reserva rápida fácil",
        Customer_Care_24: "Atención al cliente 24/7",
        Register: "Mis reservas",
        Car_Rental_at: "Alquiler de coches en",
        rental_agencies_either_onsite_or_off_the_air_hub:
          "agencias de alquiler ya sea en el sitio o fuera del centro aéreo",
        manageBooking: "gestionar reserva",
        Book_car_rental_at: "Reservar coche de alquiler en",
        airport_from_one_of_the: "aeropuerto de uno de los",
        Car_Rental_Companies_Executing_in:
          "Empresas de alquiler de coches que ejecutan en",
        Top: "Mejores ",
        Why_Choose_Us: "Por qué elegirnos",
        Most_Popular_Car_Rental_in: "Alquiler de coches más popular en",
        most_popular: "Más Popular",

        Popular_Car_Rental_Groups: "Grupos de alquiler de coches populares",
        Nearby_Car_Rentals: "Alquiler de coches cerca",
        FAQs_about: "preguntas frecuentes sobre",
        Main_Destinations: "Principales Destinos",
        special_offers: "Ofertas especiales",
        special_offers_p: "Estos destinos populares tienen mucho que ofrecer",
        special_offers_1: "Cosas que hacer en Tu viaje",
        special_offers_2: "Deja volar tu curiosidad \n Reserva el billete",
        special_offers_3: "Hasta un 70% de descuento!",
        Popular_Destinations: "Destinos Populares",
        Experiences: "Experiencias",
        Overheard_from_Travelers: "Oído de los viajeros",
        get_inspirateion: "Inspírate para tu próximo viaje",
        destination_we_love: "destino que amamos",
        testimonial_q_1: "Puedo editar mi reserva?",
        testimonial_c_1:
          "Puede cambiar su reserva a través de la sección Administrar reserva de nuestro sitio web. Una vez que haya iniciado sesión, vaya a la sección Saltar a para ir a las secciones respectivas que desee. Aquí puede solicitar un cambio de nombre, agregar extras opcionales, cambiar de vehículo, fechas, horarios o ubicación, así como actualizar su número de vuelo.",
        testimonial_q_2: "Qué necesito para recoger el coche?",
        testimonial_c_2:
          "Es posible que deba presentar lo siguiente en el mostrador de alquiler:\n 1. Tarjeta de crédito con fondos suficientes para cubrir el exceso (normalmente no se aceptan tarjetas de débito).\n 2. La licencia original del conductor principal, licencia física, con una antigüedad mínima de un año (algunos proveedores pueden requerir más tiempo, consulte sus términos y condiciones).\n 3. Identificación con fotografía adicional.\n 4. Tu bono de alquiler de coche digital.\n 5. Cualquier otra documentación especificada en su bono de reserva.\n Puede haber algunas diferencias en la documentación requerida en función de dónde esté alquilando y con qué proveedor esté alquilando. Asegúrese de comprobar las condiciones de alquiler para su alquiler específico. Toda la documentación requerida debe estar a nombre del conductor principal.",
        testimonial_q_3:
          "Puedo cambiar las fechas o los horarios de mi reserva?",
        testimonial_c_3:
          "Puede cambiar la fecha y la hora de recogida o entrega en la sección Gestionar reserva de nuestra web. Use la sección 'Saltar a' y seleccione 'Ubicación de recogida', use la opción 'Editar' para modificar sus fechas o ubicación. Los cambios son posibles hasta la hora de recogida, pero están sujetos a disponibilidad.",
        testimonial_q_4:
          "Puedo obtener un descuento por devolver el coche antes?",
        testimonial_c_4:
          "Desafortunadamente, no podemos ofrecer ningún reembolso en los días no utilizados si devuelve el automóvil antes de lo previsto originalmente. Todos los vehículos están reservados para el período de alquiler completo.",
        testimonial_q_5: "Puedo solicitar un coche automático?",
        testimonial_c_5:
          "Sí. Al hacer una reserva, puede usar nuestros filtros de búsqueda en el lado izquierdo para mostrar autos con 'Transmisión automática' únicamente.",
        newslettter_heading: "Su viaje de viaje comienza aquí",
        newsletter_para: "Regístrate y te enviaremos las mejores ofertas",
        best_car_rent: "Encuentra las mejores ofertas de alquiler de coches en",
        with_top_car: "con las principales compañías de alquiler y marcas en",
        book_now_with: "Reserva ahora con",
      },
    },
    pt: {
      translation: {
        homepage_front_heading:
          "Aluguel de Carros Baratos - Pesquisar, Comparar e Economizar",
        line_below_heading_home_hero:
          "Descubra lugares incríveis em ofertas exclusivas ",
        best_price_gurrante: "Garantia de melhor preço",
        Easy_Quick_Booking: "Reserva Rápida Fácil",
        Customer_Care_24: "Atendimento ao cliente 24/7",
        Register: "Minhas reservas",
        Car_Rental_at: "Aluguel de carros em",
        rental_agencies_either_onsite_or_off_the_air_hub:
          "agências de aluguel no local ou fora do hub aéreo",
        manageBooking: "Gerenciar reserva",
        Book_car_rental_at: "Reservar aluguel de carro em",
        airport_from_one_of_the: "aeroporto de um dos",
        Car_Rental_Companies_Executing_in:
          "Empresas de aluguel de carros em execução",
        Top: "Principal",
        Why_Choose_Us: "Porque escolher-nos",
        Most_Popular_Car_Rental_in: "Aluguel de carros mais popular em",
        most_popular: "Mais Popular",

        car_rental_in: "Aluguel de carro em",
        Popular_Car_Rental_Groups: "Grupos populares de aluguel de carros",
        Nearby_Car_Rentals: "Aluguel de carros nas proximidades",
        FAQs_about: "Perguntas frequentes sobre",
        Main_Destinations: "Principais Destinos",
        special_offers: "Ofertas especiais",
        special_offers_p: "Estes destinos populares têm muito a oferecer",
        special_offers_1: "Coisas para fazer na sua viagem",
        special_offers_2: "Deixe sua curiosidade \n Reserve a passagem",
        special_offers_3: "Até 70% de desconto!",
        Popular_Destinations: "Destinos Populares",
        Experiences: "Experiências",
        Overheard_from_Travelers: "Ouvido de Viajantes",
        get_inspirateion: "Inspire-se para a sua próxima viagem",
        destination_we_love: "Destinos que amamos",
        testimonial_q_1: "Posso editar a minha reserva?",
        testimonial_c_1:
          'Você pode alterar sua reserva através da seção Gerenciar Reservas do nosso site. Uma vez logado, seção "Ir para", para ir para as respectivas seções que você deseja. Aqui você pode solicitar a alteração de nome, adicionar extras opcionais, alterar veículo, datas, horários ou local, bem como atualizar o número do seu voo.',
        testimonial_q_2: "O que eu preciso para pegar o carro?",
        testimonial_c_2:
          "Pode ser necessário apresentar o seguinte no balcão da locadora:\n 1. Cartão de crédito com fundos suficientes para cobrir o excesso (cartões de débito geralmente não são aceitos).\n 2. Carteira de habilitação original do motorista principal, carteira física, mantida por um mínimo de um ano (alguns fornecedores podem exigir mais, por favor, verifique os termos e condições).\n 3. Identificação com foto adicional.\n 4. Seu voucher digital de aluguel de carro.\n 5. Qualquer outra documentação especificada em seu voucher de reserva. \n Pode haver algumas diferenças na documentação necessária com base em onde você está alugando e com qual fornecedor está alugando. Certifique-se de verificar as condições de locação para o seu aluguel específico. Toda a documentação necessária deve estar no nome do motorista principal.",
        testimonial_q_3: "Posso alterar as datas ou horários da minha reserva?",
        testimonial_c_3:
          "Você pode alterar a data e hora de embarque ou desembarque acessando a seção Gerenciar reservas do nosso site. Use a seção 'Ir para' e selecione 'Local de retirada', use a opção 'Editar' para alterar suas datas ou local. Alterações são possíveis até o horário de embarque, mas estão sujeitas à disponibilidade.",
        testimonial_q_4:
          "Posso obter um desconto para devolver o carro mais cedo?",
        testimonial_c_4:
          "Infelizmente, não podemos oferecer nenhum reembolso por dias não utilizados se você devolver o carro antes do combinado originalmente. Todos os veículos são reservados para o período completo de locação.",
        testimonial_q_5: "Posso solicitar um carro automático?",
        testimonial_c_5:
          "Sim. Ao fazer uma reserva, você pode usar nossos filtros de pesquisa no lado esquerdo para exibir carros apenas com 'Transmissão automática'.",
        newslettter_heading: "Sua jornada de viagem começa aqui",
        newsletter_para:
          "Cadastre-se e enviaremos as melhores ofertas para você",
        best_car_rent: "Encontre as melhores ofertas de aluguel de carros em",
        with_top_car: "com as principais empresas de aluguel e marcas em",
        book_now_with: "Reserve agora com",
        // Add more languages as needed
      },
    },
    fr: {
      translation: {
        car_rental_in:
          '"Location de Voitures Pas Chères - Rechercher, Comparer et Économiser',

        homepage_front_heading: "Le Monde Vous Attend",
        line_below_heading_home_hero:
          "Découvrez des endroits incroyables à des offres exclusives",
        best_price_gurrante: "Meilleur Prix Garanti",
        Easy_Quick_Booking: "Réservation Facile et Rapide",
        Customer_Care_24: "Service Client 24/7",
        Register: "Mes réservations",
        Car_Rental_at: "Location de Voiture à",
        rental_agencies_either_onsite_or_off_the_air_hub:
          "Agences de location soit sur place soit hors de l'aéroport",
        manageBooking: "Gérer la Réservation",
        Book_car_rental_at: "Réservez la Location de Voiture à",
        airport_from_one_of_the: "Aéroport à partir de l'un des",
        Car_Rental_Companies_Executing_in:
          "Compagnies de Location de Voitures Opérant à",
        Top: "Meilleur",
        Why_Choose_Us: "Pourquoi Nous Choisir",
        Most_Popular_Car_Rental_in: "Location de Voiture la Plus Populaire à",
        most_popular: "Le plus populaire",

        Popular_Car_Rental_Groups: "Groupes de Location de Voitures Populaires",
        Nearby_Car_Rentals: "Locations de Voitures à Proximité",
        FAQs_about: "FAQ sur",
        Main_Destinations: "Destinations Principales",
        special_offers: "Offres Spéciales",
        special_offers_p: "Ces destinations populaires ont beaucoup à offrir",
        special_offers_1: "Activités à Faire Pendant Votre Voyage",
        special_offers_2: "Laissez parler votre curiosité\nRéservez le billet",
        special_offers_3: "Jusqu’à 70% de Remise !",
        Popular_Destinations: "Destinations Populaires",
        Experiences: "Expériences",
        Overheard_from_Travelers: "Entendu des Voyageurs",
        get_inspirateion: "Trouvez l'Inspiration pour votre Prochain Voyage",
        destination_we_love: "Destinations que Nous Aimons",
        testimonial_q_1: "Puis-je modifier ma réservation ?",
        testimonial_c_1:
          "Vous pouvez modifier votre réservation via la section Gérer la Réservation de notre site Web. Une fois connecté, accédez à la section « Aller à », pour accéder aux sections respectives que vous souhaitez. Ici, vous pouvez demander un changement de nom, ajouter des options facultatives, changer de véhicule, de dates, d'heures ou de lieu, ainsi que mettre à jour votre numéro de vol.",
        testimonial_q_2: "De quoi ai-je besoin pour récupérer la voiture ?",
        testimonial_c_2:
          "Les éléments suivants peuvent être requis au comptoir de location :\n 1. Carte de crédit avec des fonds suffisants pour couvrir la franchise (les cartes de débit ne sont généralement pas acceptées).\n 2. Permis de conduire original du conducteur principal, en version physique, détenu depuis au moins un an (certains fournisseurs peuvent exiger une période plus longue, veuillez consulter vos conditions générales).\n 3. Pièce d'identité supplémentaire avec photo.\n 4. Votre bon de location de voiture numérique.\n 5. Tout autre document spécifié sur votre bon de réservation.\n Il peut y avoir des différences dans les documents requis en fonction de l'endroit où vous louez et du fournisseur avec lequel vous louez. Assurez-vous de vérifier les conditions de location spécifiques à votre location. Tous les documents requis doivent être au nom du conducteur principal.",
        testimonial_q_3:
          "Puis-je modifier les dates ou les heures de ma réservation ?",
        testimonial_c_3:
          "Vous pouvez modifier la date et l'heure de prise en charge ou de restitution en vous rendant dans la section Gérer la Réservation de notre site Web. Utilisez la section « Aller à » et sélectionnez « Lieu de Prise en Charge », utilisez l'option « Modifier » pour modifier vos dates ou votre lieu. Les modifications sont possibles jusqu'à l'heure de prise en charge, mais sont soumises à disponibilité.",
        testimonial_q_4:
          "Puis-je obtenir une réduction si je rends la voiture plus tôt ?",
        testimonial_c_4:
          "Malheureusement, nous ne pouvons pas offrir de remboursement pour les jours non utilisés si vous rendez la voiture plus tôt que prévu. Tous les véhicules sont réservés pour la période de location complète.",
        testimonial_q_5: "Puis-je demander une voiture automatique ?",
        testimonial_c_5:
          "Oui. Lors de la réservation, vous pouvez utiliser nos filtres de recherche sur le côté gauche pour afficher uniquement les voitures avec une 'Transmission Automatique',",
        newslettter_heading: "Votre voyage commence ici",
        newsletter_para:
          "Inscrivez-vous et nous vous enverrons les meilleures offres",
        best_car_rent:
          "Trouvez les meilleures offres de location de voitures à",
        with_top_car:
          "avec les meilleures entreprises de location et marques à",
        book_now_with: "Réservez maintenant avec",
      },
    },
    zh: {
      translation: {
        homepage_front_heading: "廉价租车 - 搜索，比较和节省",
        line_below_heading_home_hero: "发现令人惊叹的地方，享受独家优惠",
        best_price_gurrante: "最优惠价格保证",
        Easy_Quick_Booking: "简便快捷预订",
        Customer_Care_24: "24/7 客户服务",
        Register: "我的预订",
        Car_Rental_at: "租车在",
        rental_agencies_either_onsite_or_off_the_air_hub:
          "租车机构可以位于机场内或机场外",
        manageBooking: "管理预订",
        Book_car_rental_at: "预订租车在",
        airport_from_one_of_the: "机场之一",
        Car_Rental_Companies_Executing_in: "执行中的租车公司",
        Top: "热门",
        Why_Choose_Us: "为什么选择我们",
        Most_Popular_Car_Rental_in: "最受欢迎的租车服务在",
        most_popular: "最受欢迎的",
        Popular_Car_Rental_Groups: "热门租车组",
        Nearby_Car_Rentals: "附近的租车服务",
        FAQs_about: "常见问题解答",
        Main_Destinations: "主要目的地",
        special_offers: "特别优惠",
        special_offers_p: "这些热门目的地提供丰富的体验",
        special_offers_1: "旅行中的必做事项",
        special_offers_2: "满足您的好奇心 \n 预订机票",
        special_offers_3: "高达70%的折扣！",
        Popular_Destinations: "热门目的地",
        car_rental_in: "租车在",
        Experiences: "体验",
        Overheard_from_Travelers: "游客的见闻",
        get_inspirateion: "获得下一次旅行的灵感",
        destination_we_love: "我们喜爱的目的地",
        testimonial_q_1: "我可以修改我的预订吗？",
        testimonial_c_1:
          "您可以通过我们网站的“管理预订”部分更改预订。一旦登录，“跳转至”部分，然后转到您想要的相关部分。在这里，您可以请求更改姓名，添加可选附加服务，更改车辆、日期、时间或地点，以及更新您的航班号。",
        testimonial_q_2: "我需要什么来取车？",
        testimonial_c_2:
          "在取车柜台可能需要提供以下文件：\n 1. 信用卡，足以支付自付额（通常不接受借记卡）。\n 2. 主驾驶员的原始驾驶执照，持有至少一年（某些供应商可能要求更长时间，请查看您的条款和条件）。\n 3. 额外的身份证明。\n 4. 您的数字租车凭证。\n 5. 在您的预订凭证中指定的任何其他文件。\n 根据您的租车地点和供应商的不同，所需的文件可能有所不同。请确保所有必需的文件以主驾驶员的姓名提供。",
        testimonial_q_3: "我可以更改预订的日期或时间吗？",
        testimonial_c_3:
          "您可以通过我们网站的“管理预订”部分更改取车或还车日期和时间。使用“跳转至”部分，选择“取车地点”，使用“编辑”选项来修改日期或地点。更改可以在取车时间前进行，但视供应商的情况而定。",
        testimonial_q_4: "如果提前还车，我可以获得折扣吗？",
        testimonial_c_4:
          "很抱歉，如果您提前还车，我们无法提供任何未使用天数的退款。所有车辆都将保留全程租用。",
        testimonial_q_5: "我可以要求自动挡汽车吗？",
        testimonial_c_5:
          "可以。在预订时，您可以使用我们网站左侧的搜索过滤器，只显示“自动挡汽车”。",
        newslettter_heading: "您的旅行之旅从这里开始",
        newsletter_para: "注册并我们将向您发送最佳优惠",
        best_car_rent: "在此找到最佳租车优惠",
        with_top_car: "与顶级租车公司和品牌一同",
        book_now_with: "立即预订，使用",
      },
    },
    it: {
      translation: {
        homepage_front_heading:
          "Noleggio Auto Economico - Cerca, Confronta e Risparmia",
        line_below_heading_home_hero:
          "Scopri luoghi incredibili a offerte esclusive",
        best_price_gurrante: "Miglior Prezzo Garantito",
        Easy_Quick_Booking: "Prenotazione Facile e Veloce",
        Customer_Care_24: "Assistenza Clienti 24/7",
        Register: "Le mie prenotazioni",
        Car_Rental_at: "Noleggio Auto a",
        rental_agencies_either_onsite_or_off_the_air_hub:
          "agenzie di noleggio sia in loco che fuori dal polo aeroportuale",
        manageBooking: "Gestisci Prenotazione",
        Book_car_rental_at: "Prenota Noleggio Auto a",
        airport_from_one_of_the: "aeroporto da uno dei",
        Car_Rental_Companies_Executing_in:
          "Compagnie di Noleggio Auto operanti a",
        Top: "Top",
        car_rental_in: "Noleggio auto a",
        Why_Choose_Us: "Perché Sceglierci",
        Most_Popular_Car_Rental_in: "Noleggio Auto più Popolare a",
        most_popular: "Il più popolare",

        Popular_Car_Rental_Groups: "Gruppi di Noleggio Auto Popolari",
        Nearby_Car_Rentals: "Noleggi Auto Vicini",
        FAQs_about: "Domande frequenti su",
        Main_Destinations: "Destinazioni Principali",
        special_offers: "Offerte Speciali",
        special_offers_p:
          "Queste destinazioni popolari offrono molto da scoprire",
        special_offers_1: "Cose da Fare durante il Tuo Viaggio",
        special_offers_2: "Soddisfa la Tua Curiosità \n Prenota il Biglietto",
        special_offers_3: "Sconto fino al 70%!",
        Popular_Destinations: "Destinazioni Popolari",
        Experiences: "Esperienze",
        Overheard_from_Travelers: "Detti dai Viaggiatori",
        get_inspirateion: "Ispirati per il Tuo Prossimo Viaggio",
        destination_we_love: "Destinazioni che Amiamo",
        testimonial_q_1: "Posso modificare la mia prenotazione?",
        testimonial_c_1:
          'Puoi modificare la tua prenotazione tramite la sezione "Gestisci Prenotazione" del nostro sito web. Una volta effettuato l\'accesso, vai alla sezione "Vai a" per accedere alle sezioni pertinenti. Qui puoi richiedere una modifica del nome, aggiungere servizi opzionali, cambiare veicolo, date, orari o luogo, e aggiornare il numero del volo.',
        testimonial_q_2: "Di cosa ho bisogno per ritirare l'auto?",
        testimonial_c_2:
          "Presso il banco del noleggio potrebbe essere necessario presentare i seguenti documenti:\n 1. Carta di credito con fondi sufficienti per coprire la franchigia (di solito le carte di debito non sono accettate).\n 2. Patente originale del conducente principale, valida da almeno un anno (alcuni fornitori potrebbero richiedere un periodo più lungo, verifica i termini e le condizioni).\n 3. Documento di identità aggiuntivo.\n 4. Il tuo voucher di noleggio auto digitale.\n 5. Qualsiasi altra documentazione specificata nel tuo voucher di prenotazione.\n Potrebbero esserci alcune differenze nella documentazione richiesta in base al luogo di noleggio e al fornitore con cui stai noleggiando. Assicurati di verificare le condizioni di noleggio per il tuo specifico noleggio. Tutta la documentazione richiesta deve essere a nome del conducente principale.",
        testimonial_q_3:
          "Posso cambiare le date o gli orari della mia prenotazione?",
        testimonial_c_3:
          'Puoi cambiare la data e l\'orario di ritiro o consegna recandoti nella sezione "Gestisci Prenotazione" del nostro sito web. Utilizza la sezione "Vai a" e seleziona "Luogo di ritiro", quindi usa l\'opzione "Modifica" per modificare le date o il luogo. Le modifiche sono possibili fino all\'orario di ritiro, ma sono soggette alla disponibilità.',
        testimonial_q_4:
          "Posso ottenere uno sconto per restituire l'auto in anticipo?",
        testimonial_c_4:
          "Sfortunatamente, non possiamo offrire alcun rimborso per i giorni non utilizzati se restituisci l'auto in anticipo rispetto all'orario originariamente concordato. Tutti i veicoli sono riservati per l'intero periodo di noleggio.",
        testimonial_q_5: "Posso richiedere un'auto con cambio automatico?",
        testimonial_c_5:
          'Sì. Durante la prenotazione, puoi utilizzare i filtri di ricerca sul lato sinistro del nostro sito web per visualizzare solo le auto con "Cambio Automatico".',
        newslettter_heading: "Il Tuo Viaggio Inizia Qui",
        newsletter_para: "Iscriviti e ti invieremo le migliori offerte",
        best_car_rent: "Trova le migliori offerte di noleggio auto a",
        with_top_car: "con le migliori aziende di noleggio e marchi a",
        book_now_with: "Prenota ora con",
      },
    },
    ar: {
      translation: {
        homepage_front_heading:
          "تأجير سيارات رخيصة - البحث، المقارنة، والتوفير",
        line_below_heading_home_hero: "اكتشف أماكن رائعة بعروض حصرية",
        best_price_gurrante: "ضمان أفضل الأسعار",
        Easy_Quick_Booking: "حجز سهل وسريع",
        Customer_Care_24: "خدمة العملاء على مدار الساعة طوال أيام الأسبوع",
        Register: "حجوزاتي",
        Car_Rental_at: "تأجير السيارات في",
        car_rental_in: "تأجير السيارات في",
        rental_agencies_either_onsite_or_off_the_air_hub:
          "وكالات تأجير سيارات إما في الموقع أو خارج المركز الجوي",
        manageBooking: "إدارة الحجوزات",
        Book_car_rental_at: "حجز تأجير السيارات في",
        airport_from_one_of_the: "مطار من بين",
        Car_Rental_Companies_Executing_in: "شركات تأجير السيارات العاملة في",
        Top: "أفضل",
        Why_Choose_Us: "لماذا تختارنا",
        Most_Popular_Car_Rental_in: "أكثر خدمات تأجير السيارات شهرة في",
        most_popular: "الأكثر شهرة",
        Popular_Car_Rental_Groups: "مجموعات تأجير السيارات الشهيرة",
        Nearby_Car_Rentals: "خدمات تأجير السيارات القريبة",
        FAQs_about: "الأسئلة الشائعة حول",
        Main_Destinations: "الوجهات الرئيسية",
        special_offers: "عروض خاصة",
        special_offers_p: "تقدم هذه الوجهات الشهيرة الكثير للاستكشاف",
        special_offers_1: "أشياء يمكن القيام بها في رحلتك",
        special_offers_2: "راعي فضولك\n احجز التذكرة",
        special_offers_3: "خصم يصل إلى 70%",
        Popular_Destinations: "الوجهات الشهيرة",
        Experiences: "تجارب",
        Overheard_from_Travelers: "آراء المسافرين",
        get_inspirateion: "احصل على إلهام لرحلتك القادمة",
        destination_we_love: "الوجهات التي نحبها",
        testimonial_q_1: "هل يمكنني تعديل حجزي؟",
        testimonial_c_1:
          'يمكنك تغيير حجزك من خلال قسم إدارة الحجوزات على موقعنا الإلكتروني. بمجرد تسجيل الدخول، انتقل إلى القسم "انتقل إلى" للوصول إلى الأقسام المرتبطة. هنا يمكنك طلب تغيير الاسم، وإضافة خيارات إضافية، وتغيير المركبة، والتواريخ، والأوقات، أو الموقع، وتحديث رقم الرحلة الخاص بك.',
        testimonial_q_2: "ماذا أحتاج لاستلام السيارة؟",
        testimonial_c_2:
          "قد يلزم تقديم المستندات التالية في مكتب التأجير:\n 1. بطاقة ائتمان برصيد كافٍ لتغطية الزيادة (عادة لا يتم قبول بطاقات الخصم).\n 2. رخصة القيادة الأصلية للسائق الرئيسي، والتي يجب أن تكون صالحة لمدة عام واحد على الأقل (قد تتطلب بعض الموردين فترة أطول، يُرجى التحقق من الشروط والأحكام).\n 3. وثيقة تحقق هوية إضافية.\n 4. إيصال تأجير السيارة الرقمي.\n 5. أي وثائق أخرى محددة في إيصال الحجز الخاص بك.\n قد تكون هناك بعض الاختلافات في المستندات المطلوبة اعتمادًا على مكان التأجير والمورد الذي تستأجر منه. تأكد من التحقق من شروط التأجير للتأجير الخاص بك. يجب أن تكون جميع المستندات المطلوبة باسم السائق الرئيسي.",
        testimonial_q_3: "هل يمكنني تغيير التواريخ أو الأوقات في حجزي؟",
        testimonial_c_3:
          'يمكنك تغيير تاريخ ووقت الاستلام أو التسليم عن طريق الانتقال إلى قسم إدارة الحجوزات على موقعنا الإلكتروني. استخدم القسم "انتقل إلى" واختر "مكان الاستلام"، ثم استخدم الخيار "تعديل" لتعديل التواريخ أو الموقع. يمكن إجراء التغييرات حتى وقت الاستلام، ولكنها تخضع للتوفر.',
        testimonial_q_4:
          "هل يمكنني الحصول على خصم إذا قمت بإعادة السيارة مبكرًا؟",
        testimonial_c_4:
          "للأسف، لا يمكننا تقديم أي استرداد للأيام غير المستخدمة إذا قمت بإعادة السيارة مبكرًا عن الوقت المتفق عليه أصلاً. جميع السيارات محجوزة لفترة التأجير بالكامل.",
        testimonial_q_5: "هل يمكنني طلب سيارة أوتوماتيكية؟",
        testimonial_c_5:
          'نعم. عند القيام بالحجز، يمكنك استخدام مرشحات البحث على الجانب الأيسر من موقعنا الإلكتروني لعرض السيارات ذات "ناقل حركة أوتوماتيكي" فقط.',
        newslettter_heading: "رحلتك تبدأ هنا",
        newsletter_para: "اشترك وسنرسل لك أفضل الصفقات",
        best_car_rent: "ابحث عن أفضل عروض تأجير السيارات في",
        with_top_car: "مع أفضل شركات وعلامات تأجير السيارات في",
        book_now_with: "احجز الآن مع",
      },
    },
    nl: {
      translation: {
        homepage_front_heading:
          "Goedkope Autoverhuur - Zoeken, Vergelijken en Besparen",
        line_below_heading_home_hero:
          "Ontdek Geweldige Plekken Tegen Exclusieve Aanbiedingen",
        best_price_gurrante: "Beste Prijs Garantie",
        Easy_Quick_Booking: "Makkelijk en Snel Boeken",
        Customer_Care_24: "Klantenservice 24/7",
        Register: "Mijn reserveringen",
        Car_Rental_at: "Autoverhuur In",
        rental_agencies_either_onsite_or_off_the_air_hub:
          "Verhuurlocaties op de luchthaven of elders",
        manageBooking: "Beheer Reservering",
        Book_car_rental_at: "Autoverhuur Boeken In",
        airport_from_one_of_the: "Luchthaven van een van de",
        Car_Rental_Companies_Executing_in: "Autoverhuurbedrijven Actief In",
        car_rental_in: "Autoverhuur in",
        Top: "Top",
        Why_Choose_Us: "Waarom Voor Ons Kiezen",
        Most_Popular_Car_Rental_in: "Meest Populaire Autoverhuur In",
        most_popular: "Meest Populair",
        Popular_Car_Rental_Groups: "Populaire Autoverhuur Groepen",
        Nearby_Car_Rentals: "Autoverhuur In De Buurt",
        FAQs_about: "Veelgestelde Vragen Over",
        Main_Destinations: "Belangrijkste Bestemmingen",
        special_offers: "Speciale Aanbiedingen",
        special_offers_p: "Deze Populaire Bestemmingen Hebben Veel Te Bieden",
        special_offers_1: "Dingen Om Te Doen Tijdens Je Reis",
        special_offers_2: "Bevredig Je Nieuwsgierigheid \n Boek Het Ticket",
        special_offers_3: "Tot 70% Korting!",
        Popular_Destinations: "Populaire Bestemmingen",
        Experiences: "Ervaringen",
        Overheard_from_Travelers: "Overgenomen Van Reizigers",
        get_inspirateion: "Inspiratie Opdoen Voor Je Volgende Reis",
        destination_we_love: "Bestemmingen Die Wij Geweldig Vinden",
        testimonial_q_1: "Kan Ik Mijn Reservering Aanpassen?",
        testimonial_c_1:
          'Je Kunt Je Reservering Aanpassen Via De "Beheer Reservering" Sectie Op Onze Website. Zodra Je Bent Ingelogd, Ga Je Naar De "Ga Naar" Sectie Om Naar De Relevante Onderdelen Te Gaan. Hier Kun Je Een Naamswijziging Aanvragen, Optionele Extra\'s Toevoegen, Voertuig, Data, Tijden Of Locatie Wijzigen, Evenals Je Vluchtnummer Updaten.',
        testimonial_q_2: "Wat Heb Ik Nodig Om De Auto Op Te Halen?",
        testimonial_c_2:
          "Bij Het Ophaalpunt Moet Mogelijk Het Volgende Worden Overlegd:\n 1. Creditcard Met Voldoende Middelen Om Het Eigen Risico Te Dekken (Meestal Worden Debetkaarten Niet Geaccepteerd).\n 2. Het Originele Rijbewijs Van De Hoofdbestuurder, Fysiek Rijbewijs, In Bezit Van Ten Minste Één Jaar (Sommige Leveranciers Kunnen Een Langere Periode Vereisen, Controleer De Voorwaarden).\n 3. Extra Identificatie Met Foto.\n 4. Je Digitale Autohuurvoucher.\n 5. Eventuele Andere Documentatie Zoals Gespecificeerd Op Je Boekingsvoucher.\n Er Kunnen Verschillen Zijn In De Vereiste Documentatie, Afhankelijk Van Waar Je Huurt En Met Welke Leverancier Je Huurt. Zorg Ervoor Dat Alle Vereiste Documenten Op Naam Staan Van De Hoofdbestuurder.",
        testimonial_q_3:
          "Kan Ik De Data Of Tijden Van Mijn Reservering Wijzigen?",
        testimonial_c_3:
          'Je Kunt De Ophaal- Of Aflevertijd En -Datum Wijzigen Door Naar De "Beheer Reservering" Sectie Op Onze Website Te Gaan. Gebruik De "Ga Naar" Sectie En Selecteer "Ophaallocatie", Gebruik De "Bewerken" Optie Om Je Data Of Locatie Aan Te Passen. Wijzigingen Zijn Mogelijk Tot Aan Je Ophaaltijd, Maar Zijn Afhankelijk Van Beschikbaarheid.',
        testimonial_q_4:
          "Kan Ik Korting Krijgen Als Ik De Auto Eerder Terugbreng?",
        testimonial_c_4:
          "Helaas Kunnen We Geen Restitutie Geven Voor Ongebruikte Dagen Als Je De Auto Eerder Terugbrengt Dan Oorspronkelijk Afgesproken. Alle Voertuigen Zijn Gereserveerd Voor De Volledige Huurperiode.",
        testimonial_q_5: "Kan Ik Een Automatische Auto Aanvragen?",
        testimonial_c_5:
          'Ja. Bij Het Maken Van Een Reservering Kun Je Onze Zoekfilters Aan De Linkerkant Gebruiken Om Alleen Auto\'s Met "Automatische Transmissie" Te Tonen.',
        newslettter_heading: "Je Reisavontuur Begint Hier",
        newsletter_para: "Meld Je Aan En We Sturen Je De Beste Aanbiedingen",
        best_car_rent: "Vind de beste autoverhuurdeals bij",
        with_top_car: "met topverhuurbedrijven en merken bij",
        book_now_with: "Nu boeken met",
      },
    },
    de: {
      translation: {
        homepage_front_heading:
          "Günstige Autovermietung - Suchen, Vergleichen und Sparen",
        line_below_heading_home_hero:
          "Entdecke erstaunliche Orte zu exklusiven Angeboten",
        best_price_gurrante: "Bestpreisgarantie",
        Easy_Quick_Booking: "Einfache und schnelle Buchung",
        Customer_Care_24: "Kundenservice 24/7",
        Register: "Meine Buchungen",
        Car_Rental_at: "Autovermietung in",
        rental_agencies_either_onsite_or_off_the_air_hub:
          "Vermietungsagenturen entweder vor Ort oder außerhalb des Luft-Drehkreuzes",
        manageBooking: "Buchung verwalten",
        Book_car_rental_at: "Autovermietung buchen in",
        airport_from_one_of_the: "Flughafen von einem der",
        Car_Rental_Companies_Executing_in:
          "Autovermietungsunternehmen tätig in",
        Top: "Top",
        Why_Choose_Us: "Warum uns wählen",
        Most_Popular_Car_Rental_in: "Beliebteste Autovermietung in",
        most_popular: "Am beliebtesten",

        Popular_Car_Rental_Groups: "Beliebte Autovermietungsgruppen",
        Nearby_Car_Rentals: "Autovermietung in der Nähe",
        FAQs_about: "FAQs über",
        Main_Destinations: "Hauptziele",
        special_offers: "Sonderangebote",
        special_offers_p: "Diese beliebten Reiseziele haben viel zu bieten",
        special_offers_1: "Aktivitäten für deine Reise",
        special_offers_2: "Befriedige deine Neugierde \n Buche dein Ticket",
        special_offers_3: "Bis zu 70% Rabatt!",
        Popular_Destinations: "Beliebte Reiseziele",
        Experiences: "Erfahrungen",
        Overheard_from_Travelers: "Über Reisende gehört",
        get_inspirateion: "Inspiration für deine nächste Reise",
        destination_we_love: "Ziele, die wir lieben",
        testimonial_q_1: "Kann ich meine Buchung bearbeiten?",
        testimonial_c_1:
          'Du kannst deine Buchung über den Abschnitt "Buchung verwalten" auf unserer Website bearbeiten. Sobald du eingeloggt bist, gehe zu "Gehe zu" und wähle die entsprechenden Abschnitte aus, die du bearbeiten möchtest. Hier kannst du eine Namensänderung beantragen, optionale Extras hinzufügen, das Fahrzeug, Daten, Zeiten oder den Ort ändern sowie deine Flugnummer aktualisieren.',
        testimonial_q_2: "Was benötige ich, um das Auto abzuholen?",
        testimonial_c_2:
          "Am Abholort müssen möglicherweise folgende Dokumente vorgelegt werden:\n 1. Kreditkarte mit ausreichendem Guthaben, um die Selbstbeteiligung zu decken (in der Regel werden Debitkarten nicht akzeptiert).\n 2. Der Originalführerschein des Hauptfahrers, physischer Führerschein, im Besitz von mindestens einem Jahr (einige Anbieter können eine längere Dauer verlangen, überprüfe die Bedingungen).\n 3. Zusätzlicher Lichtbildausweis.\n 4. Dein digitales Mietwagenvoucher.\n 5. Alle anderen im Buchungsvoucher angegebenen Dokumente.\n Es kann je nach Mietort und Anbieter Unterschiede in den benötigten Dokumenten geben. Stelle sicher, dass alle erforderlichen Dokumente auf den Namen des Hauptfahrers ausgestellt sind.",
        testimonial_q_3:
          "Kann ich die Daten oder Zeiten meiner Buchung ändern?",
        testimonial_c_3:
          'Du kannst das Abhol- oder Rückgabedatum und die Uhrzeit über den Abschnitt "Buchung verwalten" auf unserer Website ändern. Verwende die Option "Gehe zu" und wähle "Abholort", um deine Daten oder deinen Ort anzupassen. Änderungen sind bis zur Abholzeit möglich, aber abhängig von der Verfügbarkeit.',
        testimonial_q_4:
          "Bekomme ich einen Rabatt, wenn ich das Auto früher zurückbringe?",
        testimonial_c_4:
          "Leider können wir keine Erstattung für ungenutzte Tage gewähren, wenn du das Auto früher als ursprünglich vereinbart zurückbringst. Alle Fahrzeuge sind für den gesamten Mietzeitraum reserviert.",
        testimonial_q_5: "Kann ich ein Automatikauto anfordern?",
        testimonial_c_5:
          'Ja. Bei der Buchung kannst du unsere Suchfilter auf der linken Seite verwenden, um nur Autos mit "Automatikgetriebe" anzuzeigen.',
        newslettter_heading: "Dein Reiseabenteuer beginnt hier",
        newsletter_para: "Melde dich an und wir senden dir die besten Angebote",
        best_car_rent: "Finde die besten Mietwagenangebote bei",
        with_top_car: "bei führenden Mietunternehmen und Marken",
        book_now_with: "Jetzt buchen mit",
      },
    },
    tr: {
      translation: {
        homepage_front_heading:
          "Ucuz Araba Kiralama - Ara, Karşılaştır ve Tasarruf Et",
        line_below_heading_home_hero: "Özel fırsatlarda harika yerleri keşfet",
        best_price_gurrante: "En İyi Fiyat Garantisi",
        Easy_Quick_Booking: "Kolay ve Hızlı Rezervasyon",
        Customer_Care_24: "Müşteri Hizmetleri 24/7",
        Register: "Rezervasyonlarım",
        Car_Rental_at: "Araç Kiralama",
        rental_agencies_either_onsite_or_off_the_air_hub:
          "Kiralama acenteleri ya da havaalanı dışındaki şubeler",
        manageBooking: "Rezervasyon Yönetimi",
        Book_car_rental_at: "Araç Kiralama",
        airport_from_one_of_the: "Havalimanından birinde",
        Car_Rental_Companies_Executing_in:
          "Faaliyet gösteren Araç Kiralama Şirketleri",
        Top: "En İyi",
        car_rental_in: "Autoverhuur in",
        Why_Choose_Us: "Neden Bizi Tercih Etmelisiniz",
        Most_Popular_Car_Rental_in: "En Popüler Araç Kiralama",
        most_popular: "En Popüler",
        Popular_Car_Rental_Groups: "Popüler Araç Kiralama Grupları",
        Nearby_Car_Rentals: "Yakındaki Araç Kiralamaları",
        FAQs_about: "Hakkında Sıkça Sorulan Sorular",
        Main_Destinations: "Ana Hedefler",
        special_offers: "Özel Teklifler",
        special_offers_p: "Bu popüler destinasyonlar birçok şey sunuyor",
        special_offers_1: "Yolculuğunuz için Yapılacaklar",
        special_offers_2: "Merakınızı giderin \n Biletinizi şimdi alın",
        special_offers_3: "Tüm Fiyatlar İçin %70 İndirim!",
        Popular_Destinations: "Popüler Destinasyonlar",
        Experiences: "Deneyimler",
        car_rental_in: "Araç Kiralama:",
        Overheard_from_Travelers: "Yolculardan Alıntılar",
        get_inspirateion: "Sonraki seyahatiniz için ilham alın",
        destination_we_love: "Sevdiğimiz Destinasyonlar",
        testimonial_q_1: "Rezervasyonumu düzenleyebilir miyim?",
        testimonial_c_1:
          'Rezervasyonunuzu web sitemizin "Rezervasyon Yönetimi" bölümünden düzenleyebilirsiniz. Giriş yaptıktan sonra, düzenlemek istediğiniz ilgili bölüme gitmek için "Atla" bölümünü kullanın. Buradan ad değişikliği talep edebilir, isteğe bağlı ekstralar ekleyebilir, araç, tarih, saat veya konumu değiştirebilir ve uçuş numaranızı güncelleyebilirsiniz.',
        testimonial_q_2: "Aracı almak için neye ihtiyacım var?",
        testimonial_c_2:
          "Kiralama tezgahında şunları sunmanız gerekebilir:\n 1. Kendinden temin edilmemiş kart ile aracın hasar tutarını karşılayacak yeterli bakiyeye sahip kredi kartı (genellikle banka kartları kabul edilmez).\n 2. Ana sürücünün orijinal sürücü belgesi, fiziksel belge, en az bir yıldır geçerli (bazı tedarikçiler daha uzun bir süre talep edebilir, koşullarınızı kontrol edin).\n 3. Ek fotoğraflı kimlik.\n 4. Dijital kiralık araç kuponunuz.\n 5. Rezervasyon kuponunuzda belirtilen diğer belgeler.\n Kiralama yaptığınız yer ve tedarikçiye bağlı olarak gereken belgelerde farklılıklar olabilir. Tüm gerekli belgelerin ana sürücünün adına düzenlenmiş olması gerekmektedir.",
        testimonial_q_3:
          "Rezervasyonumun tarihlerini veya saatlerini değiştirebilir miyim?",
        testimonial_c_3:
          'Web sitemizin "Rezervasyon Yönetimi" bölümüne giderek alım veya teslim tarihini ve saatini değiştirebilirsiniz. "Atla" bölümünü kullanın ve "Alım Yeri" ni seçin, "Düzenle" seçeneğini kullanarak tarihlerinizi veya yerinizi değiştirin. Değişiklikler alım saatinize kadar mümkündür, ancak mevcutluğa bağlıdır.',
        testimonial_q_4:
          "Aracı planlandığından erken teslim etmek için indirim alabilir miyim?",
        testimonial_c_4:
          "Ne yazık ki, aracı planlandığından erken teslim etmeniz durumunda kullanılmayan günler için herhangi bir geri ödeme yapamayız. Tüm araçlar tam kiralama süresi için ayrılmıştır.",
        testimonial_q_5: "Otomatik bir araç talep edebilir miyim?",
        testimonial_c_5:
          'Evet. Rezervasyon yaparken sol taraftaki arama filtrelerimizi kullanarak sadece "Otomatik Şanzımanlı" araçları gösterebilirsiniz.',
        newslettter_heading: "Seyahat maceranız burada başlıyor",
        newsletter_para: "Kaydolun ve size en iyi fırsatları gönderelim",
        best_car_rent: "En iyi araç kiralama fırsatlarını bulun:",
        with_top_car: "üst düzey kiralama şirketleri ve markalarıyla birlikte",
        book_now_with: "Hemen rezervasyon yapın:",
      },
    },
  },

  // Default namespace
  ns: ["translation"],
  defaultNS: "translation",

  // Interpolation options
  interpolation: {
    escapeValue: false, // React already escapes values
  },
});

export default i18n;
