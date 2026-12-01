export type ProposalLanguage = 'es' | 'en';

export interface ProposalCopy {
  title: string;
  byline: string;
  summary: string;
  offer?: { amount: string; unit: string; detail: string };
  rowsTitle: string;
  rows: [name: string, price: string, description: string][];
  sections: { title: string; items: string[] }[];
  next: string[];
}

export type Proposal = { slug: string } & Record<ProposalLanguage, ProposalCopy>;

export const proposals: Proposal[] = [
  {
    "slug": "pueblo-magico-savioraos",
    "es": {
      "title": "SavioraOS para Pueblo Mágico",
      "byline": "Propuesta comercial · Socio fundador de diseño",
      "summary": "Una instalación dedicada. Contratá sólo los módulos que ya puedas usar. No cobramos comisión por reservas ni inscripciones.",
      "offer": {
        "amount": "ARS 108.750",
        "unit": "por mes",
        "detail": "Paquete operativo completo con el beneficio fundador. Sólo Reservas: ARS 48.750 por mes."
      },
      "rowsTitle": "Alcance y precios de referencia",
      "rows": [
        [
          "Reservas gestionadas",
          "ARS 65.000 al mes",
          "Reservas online, disponibilidad, tarifas, calendario, administración, alojamiento técnico y soporte habitual."
        ],
        [
          "Eventos y retiros",
          "+ ARS 30.000 al mes",
          "Cupos, alojamientos e inscripción. Incluye la página estándar, el flujo de inscripción y pago, y la API documentada."
        ],
        [
          "Pagos y conciliación",
          "+ ARS 25.000 al mes",
          "Operación de la integración habilitada y revisión de cobros que requieren intervención."
        ],
        [
          "Portal del equipo y QR",
          "+ ARS 25.000 al mes",
          "Acceso del equipo a sus herramientas y gestión de códigos QR."
        ]
      ],
      "sections": [
        {
          "title": "Beneficio fundador y facturación",
          "items": [
            "Precio de referencia del paquete: ARS 145.000 al mes. Durante los primeros 12 meses pagos: 10% por el aporte inicial y 15% adicional por participar en prioridades y pruebas acordadas.",
            "Se factura cada módulo después de que Pueblo lo acepta. Precio fijo durante 90 días; después, revisión como máximo trimestral con 30 días de aviso. Se confirma el importe final con los impuestos aplicables.",
            "Suscripción mensual. Para terminar el servicio, avisar con 30 días de anticipación. Los costos de proveedores pagados directamente no se vuelven a facturar."
          ]
        },
        {
          "title": "Soporte e integración web",
          "items": [
            "Incluye mantenimiento, seguridad y corrección de fallas. Primera respuesta propuesta: un día hábil para incidentes críticos y dos para consultas habituales. No incluye guardia 24/7.",
            "Pueblo puede usar la página de Reservas o el enlace de pago sin contratar trabajo en su sitio. Las páginas con marca propia, cambios manuales y adaptación del sitio a la API se cotizan aparte.",
            "No hay cargo automático por CMS o conector. Un cargo recurrente sólo aplica si Pueblo elige un conector que Saviora opera y mantiene."
          ]
        },
        {
          "title": "Datos y continuidad",
          "items": [
            "Pueblo mantiene el control de sus datos, contenidos, marca y dominios. Antes de empezar, se acuerdan el respaldo, la exportación estándar y el acceso al terminar el servicio."
          ]
        }
      ],
      "next": [
        "Confirmar los módulos activos y el primer importe mensual.",
        "Nombrar a la persona referente y acordar el canal de soporte.",
        "Elegir tres prioridades y fijar la revisión a los 90 días."
      ]
    },
    "en": {
      "title": "SavioraOS for Pueblo Mágico",
      "byline": "Commercial proposal · Founding design partner",
      "summary": "A dedicated installation. Pay only for modules you can use. No fee or commission per booking or event registration.",
      "offer": {
        "amount": "ARS 108,750",
        "unit": "per month",
        "detail": "Full operational package with the founding credit. Managed Reservations only: ARS 48,750 per month."
      },
      "rowsTitle": "Scope and reference prices",
      "rows": [
        [
          "Managed Reservations",
          "ARS 65,000/month",
          "Online booking, availability, rates, calendar, admin, hosting, and routine support."
        ],
        [
          "Events & Retreats",
          "+ ARS 30,000/month",
          "Capacity, accommodation allocation, and registrations. Includes the standard event page, hosted checkout, and documented API."
        ],
        [
          "Payments & Reconciliation",
          "+ ARS 25,000/month",
          "Operation of the enabled integration and review of payments that need attention."
        ],
        [
          "Staff Portal & QR",
          "+ ARS 25,000/month",
          "Staff access to tools and management of QR codes."
        ]
      ],
      "sections": [
        {
          "title": "Founding credit and billing",
          "items": [
            "Standard package: ARS 145,000/month. For the first 12 paid months: 10% for Pueblo’s initial contribution and an additional 15% for agreed roadmap input and testing.",
            "Modules are billed after Pueblo accepts them. Prices are fixed for 90 days, then reviewed no more than quarterly with 30 days’ notice. Confirm the final amount with applicable taxes before signing.",
            "Monthly subscription. Give 30 days’ notice to end service. Provider fees Pueblo pays directly aren’t billed again."
          ]
        },
        {
          "title": "Support and website integration",
          "items": [
            "Includes maintenance, security updates, and fixes. Proposed first response: one business day for critical incidents and two for routine requests. No 24/7 on-call coverage.",
            "Pueblo can use the Reservas page or checkout link without a website project. Branded pages, manual updates, and adapting Pueblo’s site to use the API are quoted separately.",
            "No automatic CMS or connector fee. A recurring connector fee applies only if Pueblo opts into a service Saviora operates and maintains."
          ]
        },
        {
          "title": "Data and continuity",
          "items": [
            "Pueblo retains control of its data, content, brand, and domains. Before starting, agree on backups, standard export, and access when service ends."
          ]
        }
      ],
      "next": [
        "Confirm enabled modules and the first monthly fee.",
        "Name the main contact and agree on the support channel.",
        "Pick three design priorities and schedule the 90-day review."
      ]
    }
  },
  {
    "slug": "pueblo-magico-servicios-tecnicos",
    "es": {
      "title": "Servicios técnicos para Pueblo Mágico",
      "byline": "Jasper · Saviora · Propuesta por separado",
      "summary": "Jasper ayuda con el sitio, el código y la infraestructura que pertenecen a Pueblo. Cada trabajo se aprueba en pesos antes de empezar. No hace falta contratar SavioraOS.",
      "rowsTitle": "Cómo podemos trabajar",
      "rows": [
        [
          "Proyecto definido",
          "Precio fijo acordado",
          "Cotización con entregables, exclusiones, fecha y criterios de entrega."
        ],
        [
          "Ajuste o soporte puntual",
          "Por hora con tope",
          "Se acuerdan la tarifa y el máximo de gasto. No se supera sin aprobación."
        ],
        [
          "Trabajo recurrente",
          "Bloque de horas o abono opcional",
          "Sólo si el volumen justifica un acuerdo regular. Se definen horas, alcance y excedentes."
        ]
      ],
      "sections": [
        {
          "title": "Integración y eventos en el sitio",
          "items": [
            "La página estándar de Reservas, el flujo de pago y la API corresponden a la suscripción activa. Un sitio con la marca de Pueblo es opcional.",
            "Para eventos ocasionales, Jasper puede actualizar la página a pedido, por evento o con un bloque de horas acordado. Si el equipo de Pueblo lo hace, no hay cargo aparte.",
            "Si se repite, cotizamos por única vez la integración para que el equipo cree, vincule y publique eventos sin editar código. Sólo se cobra un conector recurrente si se contrata operación y mantenimiento."
          ]
        },
        {
          "title": "CMS, aprobaciones y traspaso",
          "items": [
            "Separar un CMS reutilizable es desarrollo de Saviora. Migración, plantillas y capacitación específicas de Pueblo se cotizan aparte. Un aporte para adelantar el módulo requiere un hito acordado.",
            "Las correcciones del producto o de un conector contratado no se cobran como trabajo web nuevo. Se revisan compromisos previos sin volver a cobrar lo ya acordado.",
            "Pueblo conserva sus cuentas, repositorios y datos. Para tocar producción, migrar datos o cambiar DNS hace falta aprobación. Cada entrega incluye las pruebas y la documentación acordadas."
          ]
        }
      ],
      "next": [
        "Listar los trabajos pendientes y separar lo ya comprometido de lo nuevo.",
        "Definir quién aprueba alcance, presupuesto y cambios en producción.",
        "Elegir el primer trabajo y aprobar su cotización antes de empezar."
      ]
    },
    "en": {
      "title": "Technical services for Pueblo Mágico",
      "byline": "Jasper · Saviora · Separate services proposal",
      "summary": "Jasper can help with Pueblo’s own website, code, and infrastructure. Approve each engagement in pesos before work starts. No SavioraOS subscription is required.",
      "rowsTitle": "Ways to work together",
      "rows": [
        [
          "Defined project",
          "Agreed fixed price",
          "Quote with deliverables, exclusions, schedule, and acceptance criteria."
        ],
        [
          "Small change or support",
          "Hourly with a cap",
          "Agree on a rate and spending limit. Additional work requires approval."
        ],
        [
          "Recurring work",
          "Optional block of hours or retainer",
          "Only if the workload justifies it. Agree on time, scope, and overages."
        ]
      ],
      "sections": [
        {
          "title": "Integration and event pages",
          "items": [
            "The standard Reservas page, hosted checkout, and API belong to the enabled subscription. A branded page on Pueblo’s site is optional.",
            "For occasional events, Jasper can make updates on request, per event or within an agreed block of hours. There is no extra charge if Pueblo’s team does the work.",
            "If it repeats, quote a one-time integration so staff can create, link, and publish events without editing code. A recurring connector fee applies only to separately agreed operation and maintenance."
          ]
        },
        {
          "title": "CMS, approvals, and handover",
          "items": [
            "Extracting a reusable CMS is Saviora product development. Quote Pueblo-specific migration, templates, and training separately. If Pueblo wants to fund earlier delivery, agree on the milestone first.",
            "Fixes to the subscribed product or an agreed connector aren’t billed as new website work. Review prior commitments without charging again for work already agreed.",
            "Pueblo keeps its accounts, repositories, and data. Live changes, migrations, and DNS updates need approval. Handover includes the agreed testing and documentation."
          ]
        }
      ],
      "next": [
        "List open work and separate earlier commitments from new requests.",
        "Name the person who approves scope, budget, and production changes.",
        "Choose the first task and approve its quote before work starts."
      ]
    }
  },
  {
    "slug": "jasper-diego-savioraos",
    "es": {
      "title": "SavioraOS entre Jasper y Diego",
      "byline": "Propuesta de colaboración · Para conversar",
      "summary": "La decisión es compartir la propiedad del negocio o colaborar bajo un acuerdo comercial. Si todavía no están claros los roles, propongo una prueba paga de 90 días, sin promesa de participación societaria.",
      "rowsTitle": "Cómo reconocer y pagar los aportes",
      "rows": [
        [
          "Aportes anteriores",
          "Acordar por separado",
          "Registrar ideas, horas, contactos y gastos. Definir qué ya se reconoció y si queda algo por resolver."
        ],
        [
          "Referido calificado",
          "10% propuesto",
          "Sobre la suscripción neta efectivamente cobrada durante seis meses pagos como máximo, dentro del primer año."
        ],
        [
          "Participación activa en la venta",
          "15% propuesto",
          "Alternativa al 10%, no acumulable. Se acuerda un rol concreto en calificar y cerrar la venta."
        ],
        [
          "Asesoramiento o puesta en marcha",
          "Honorario acordado",
          "Por taller, entregable o bloque de horas con tope. No implica un porcentaje de todas las ventas."
        ]
      ],
      "sections": [
        {
          "title": "Ejemplo de pago",
          "items": [
            "Sobre una suscripción neta de ARS 65.000 al mes: ARS 6.500 por referido o ARS 9.750 por venta activa, cada mes elegible. A seis meses: hasta ARS 39.000 o ARS 58.500, respectivamente. Son ejemplos, no condiciones acordadas.",
            "Registrar los referidos antes de la primera conversación comercial. Se paga sobre lo cobrado después de descuentos, devoluciones e impuestos sobre la venta. Definir qué pasa con oportunidades que cierran después de la prueba."
          ]
        },
        {
          "title": "Si decidimos ser socios",
          "items": [
            "Antes de hablar de porcentajes, acordar activos existentes, tiempo y dinero a aportar, roles, decisiones y qué pasa si alguien quiere salir. El costo de reconstruir el software no define el valor del negocio ni la participación."
          ]
        },
        {
          "title": "Clientes y colaboración por separado",
          "items": [
            "Pueblo es socio fundador de diseño de los productos operativos. Soma es el segundo cliente y socio fundador de Aprendizaje. Sus beneficios no son un pago a Diego y ninguna cuenta genera comisión automáticamente."
          ]
        }
      ],
      "next": [
        "Elegir entre explorar una sociedad o empezar con una prueba paga.",
        "Acordar qué aportes previos quedan por reconocer y qué va a hacer Diego durante 90 días.",
        "Definir cómo se paga, quién toma decisiones y cuándo se revisa el acuerdo."
      ]
    },
    "en": {
      "title": "SavioraOS between Jasper and Diego",
      "byline": "Collaboration proposal · Discussion draft",
      "summary": "Decide whether to co-own the business or collaborate under a commercial agreement. If roles are still unclear, the recommendation is a paid 90-day trial with no promise of equity.",
      "rowsTitle": "How contributions could be recognized and paid",
      "rows": [
        [
          "Past contributions",
          "Agree separately",
          "List ideas, time, contacts, and expenses. Identify what was already recognized and what remains open."
        ],
        [
          "Qualified referral",
          "Proposed 10%",
          "On net subscription revenue actually collected, for up to six paid months within the first year."
        ],
        [
          "Active sales work",
          "Proposed 15%",
          "Alternative to the 10%, not added to it. Agree on a substantial role in qualifying and closing the deal."
        ],
        [
          "Advisory or onboarding",
          "Agreed fee",
          "Per workshop, deliverable, or capped block of hours. No share of all product sales."
        ]
      ],
      "sections": [
        {
          "title": "Payment example",
          "items": [
            "At ARS 65,000/month in net subscription revenue: ARS 6,500 for a referral or ARS 9,750 for active sales per eligible month. Over six months: up to ARS 39,000 or ARS 58,500 respectively. Illustrative, not agreed rates.",
            "Record qualified referrals before the first sales conversation. Pay against collected amounts after discounts, refunds, and sales taxes. Decide how to treat leads that close after the trial."
          ]
        },
        {
          "title": "If we choose ownership",
          "items": [
            "Before discussing percentages, agree on existing assets, future time and cash, responsibilities, decision rights, and what happens if either person leaves. Rebuild cost doesn’t determine business value or anyone’s share."
          ]
        },
        {
          "title": "Keep the customer agreements separate",
          "items": [
            "Pueblo is the founding design partner for operational products. Soma is the second client and founding design partner for Learning. Their credits aren’t Diego’s compensation, and neither account automatically earns commission."
          ]
        }
      ],
      "next": [
        "Choose whether to explore co-ownership or start with a paid trial.",
        "Agree which prior contributions are still open and what Diego will own for 90 days.",
        "Set how the work is paid, who can make commitments, and when to review."
      ]
    }
  }
];
