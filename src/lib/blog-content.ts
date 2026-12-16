import type { ReactNode } from "react";
import { BLOG_POSTS, type BlogPost } from "./site";

export type BlogContent = {
  intro: string;
  relatedLinks?: {label:string;href:string}[];
  sources?: { label: string; href: string }[];
  gallery?: {src:string;alt:string;caption:string}[];
  sections: { heading: string; paragraphs: string[]; list?: string[]; photo?: {src:string;alt:string;caption:string} }[];
  faq: { q: string; a: string }[];
};

export const BLOG_CONTENT: Record<string, BlogContent> = {
"the-hive-langley-drywall-installation-finishing": {
  "intro": "Look through the arch at the entrance to the corridor and you can see another arch at the far end of the hall. Stand beside the same wall and the detail that catches your eye is the narrow strip of drywall running around the inside of the opening. Mason McKenzie sent us eight photographs from The Hive in Langley on December 16. They show our drywall installation and finishing work at a stage when you can still see how the walls come together. Follow the openings through the gallery, then look up at the ceiling.",
  "sections": [
    {
      "heading": "Two different ways to turn a corner",
      "paragraphs": [
        "The broad curve in the lead photograph frames a recessed wall. Follow the left edge up from the floor. It rises straight, bends through a rounded corner and continues horizontally across the top. On the other side it turns down again. The long flat stretch between the two bends gives the recess a very different shape from the arch over the hall.",
        "Look a little deeper into that recess. There is a second line where the inside surface meets the back wall. Both lines are visible from the side. The distance between them gives you a sense of the depth of the return, the short surface that connects the front of the wall to the back of the recess.",
        "That short surface deserves its own place on a drawing. Suppose the front face is painted one colour and the back wall another. Where does the colour change? A painter could carry the front colour into the opening or bring the back colour forward. A small section through the edge, shaded to show each colour, answers the question for every corner at once.",
        "The second wide photograph gives you a useful comparison. A line of square openings sits across from the rounded detail. You can follow a straight edge right up to the head of each opening. Look across to the curve and try to pick the exact point where the vertical line starts to bend. That transition is one of the places we pay attention to when we look at a shaped opening."
      ],
      "photo": {
        "src": "/projects/hive-langley/partitions.jpg",
        "alt": "Square openings opposite a curved drywall return at The Hive in Langley.",
        "caption": "Square openings opposite a curved drywall return. Photo by Mason McKenzie / Rambo Wall & Ceiling Limited."
      }
    },
    {
      "heading": "Looking down the hall through two arches",
      "paragraphs": [
        "The photograph with the yellow fan has the longest view in the set. The nearer arch occupies almost the entire frame. A smaller curve appears in the distance, surrounded by the straight edges of the corridor. If you only saw a close view of the first opening, you would miss how often someone walking the hall will see the two shapes together.",
        "A front view answers one question about an arch. Does the outline look right against the wall around it? Walk a few steps to one side and you get a much better look at the underside. You can now see the width of the return, the line at the back edge and the way the curved portion runs into each straight side.",
        "For anyone planning a similar detail, start with the clear width you want at the bottom. Mark the height where the sides begin to curve and the height at the centre. Include the depth of the finished wall. Two openings with identical outlines on an elevation can feel quite different when one passes through a much deeper wall.",
        "A useful way to settle a design question is to draw the proposed curve at full size on a temporary surface. Stand at the point where people will first see it. A few centimetres of straight wall above a curve can look generous on a small drawing and very tight from the entrance. That is an easy conversation to have while the line is still in pencil."
      ]
    },
    {
      "heading": "The white bands across the board",
      "paragraphs": [
        "Inside the small room with the loose cable on the floor, a broad white band runs across the walls. Smaller marks form rows above and below it. You can see the same pattern overhead. These are familiar sights during joint finishing. The long runs show where adjacent boards meet and the individual spots mark fastener locations being covered.",
        "At a joint, the finisher has a little more to deal with than the line between two sheets. There is the reinforcing tape, the compound that holds it and the material used to blend the joint into the face of the board. A very narrow strip of material can leave an abrupt change in the surface. Spreading that change over a wider area makes it less visible.",
        "Board edges also explain some of the variation you see on a job. The long edges of many drywall panels have a shallow taper that makes room for tape and compound. Where two square ends meet, there is less room to bury the treatment. A finisher may need more width to make that transition gradual. The width of a white band alone tells you very little about the final appearance.",
        "Look at the inside corner of the room. The horizontal run ends there and the work continues vertically. Light falling on one wall can leave the adjacent face in shadow. Walking around the room lets you see each face in turn. A single picture taken from the doorway tends to favour whichever wall catches the light."
      ]
    },
    {
      "heading": "What the doorway hides",
      "paragraphs": [
        "Compare the bright room with the photograph looking into the darker opening. In the bright room you can follow a seam from one side to the other and pick out individual fastener marks. In the darker room much of the overhead work disappears into shadow. Both pictures belong to the same progress update. The exposure makes them difficult to compare.",
        "For a site record we like a view from far enough back to include the full opening. It places the room in relation to the hall and shows how much wall is left above the head. A second picture taken just inside the room can pick up the back of the doorway, which is almost entirely hidden from the corridor.",
        "That reverse view matters when the two sides receive different treatments. A corridor might have a continuous painted wall while a room has trim around its entrance. The drawing for the corridor can be perfectly clear and still leave us wondering how far to finish the room side. A marked photograph from each direction makes the question easy to answer.",
        "You can see exposed metal around several openings in this set. A photograph records the edge as it appeared that day. The door schedule and detail drawings tell the crew what eventually meets it. We would want those documents before pricing a row of openings on another job, even if every one of them looked the same from the hall."
      ]
    },
    {
      "heading": "Where the ceiling changes from room to room",
      "paragraphs": [
        "In the first small room, the board continues overhead. Several dark openings interrupt the ceiling surface. Through another doorway you can see round ductwork and lines running below a partially covered area. Further along the hall there is a long exposed run above the walls. Each photograph gives you a little more information about the space above eye level.",
        "When we look at a ceiling plan, one of the first things we want to find is the line where a boarded area ends. Imagine a small room opening into a corridor. The ceiling in the room runs flat to the doorway. Does it stop against the inside face of the partition, carry through the opening or turn up to meet a higher surface? Each answer changes the edges we need to finish.",
        "A plan viewed from above can hide the height of that last vertical piece. A section drawn across the doorway shows it clearly. On a takeoff we can then count the flat area overhead, measure the vertical face and include the length of the outside edge. A short drop running the length of a hall can add quite a bit of finishing work.",
        "The openings in the small room are good reminders to keep the latest layout close at hand. If a fixture moves after boarding, someone has to deal with the original hole as well as the new location. A photo with the old opening circled and the revised drawing reference beside it gives the crew a clear record of what needs attention."
      ]
    },
    {
      "heading": "Making room for a finishing pass",
      "paragraphs": [
        "One doorway in Mason’s set frames a stack of flat packages. Another has cartons and loose material just inside. Farther down the corridor a ladder stands beneath the overhead work. These everyday details are useful to a crew planning its next visit. A room can have every sheet in place and still have very little space to work along a wall.",
        "Picture the horizontal joint behind a stack of material. To draw a knife along that run, a finisher needs room to move alongside it and enough space to see the surface from an angle. Reaching a small section over the top of a stack interrupts that movement. Moving the material once, before the pass, can save several people from working around it.",
        "For a row of small rooms we find it useful to agree on a storage area and identify which room comes next. A delivery that fits comfortably in the largest room might also occupy the only space where a crew can set up for the next ceiling. A quick look at the next two work areas helps the site team choose where to put it.",
        "Drying time affects the sequence too. A coat that looks pale at the edges may still hold moisture through the thicker part of a joint. The product in use and the conditions in the room influence when the surface can take another coat. We would check those conditions on site before promising a return time from a photograph."
      ]
    },
    {
      "heading": "How light travels across a finished wall",
      "paragraphs": [
        "Look again at the corridor, this time along the wall on the right. The long view puts several joints in the same sightline. A light close to that wall can send a shadow a surprisingly long way across it. A light near the middle of a small room falls across the surface at a different angle. The same finishing detail can look quite different in the two settings.",
        "The CGC Construction Handbook explains how the intended decoration and the light hitting a surface influence the choice of drywall finish. We want to know about a strip of light tucked close to a wall, a glossy coating or a large window at the end of a long run while we are discussing the work. Each can affect what the customer will see.",
        "Primer has a separate job here. The face paper and the dried joint compound can take up paint differently. An appropriate drywall primer helps even out that difference. If there is a raised edge in the surface, the crew still needs to address the edge. Putting more colour over it can leave the same shadow in exactly the same spot.",
        "For a curved recess, a useful sample includes a little of the straight face, a bend and part of the inside return. Carry the proposed paint around the corner. Look at it from across the room and again as you walk past. The highlight will move around the curve with you. That movement is hard to judge from a flat colour chip held against the front face."
      ]
    },
    {
      "heading": "What we would photograph on the next visit",
      "paragraphs": [
        "The first picture we would repeat is the view through the arches. The near opening gives us a natural frame. Keeping the far opening in the same position makes it much easier to compare the two visits. A photograph from the opposite end would add the faces that are hidden in this set.",
        "At the broad recess we would take one photograph square to the back wall and one looking along the return. We would include the top edge in both. That pair would show how the two rounded corners relate to one another and give a close view of the surface between the front edge and the back wall.",
        "Inside the smaller rooms we would turn around after walking in. That gives us the wall above the door, both top corners and the last section of ceiling. Those are easy areas to leave out of a photo record because the person holding the camera usually stands directly underneath them.",
        "For now, these eight views document drywall installation and finishing in progress at The Hive. Our favourite detail is still the glimpse of the second arch through the first. It takes one photograph to show why the shape of an opening matters all the way down the hall."
      ]
    },
    {
      "heading": "Sending us a similar Langley project",
      "paragraphs": [
        "If a detail here looks like something on your plans, send us the photograph that comes closest and tell us what you would change. For example, you might like the long flat top on the recess but need a deeper return to accommodate shelving. That one sentence tells us which part of the picture to use as a reference.",
        "Include a floor plan with the openings marked, the elevation that shows their shape and a section where the wall changes depth. For an existing space, a photograph from each end of the room helps us understand access. If the finish schedule is still being decided, flag the walls that will get special lighting or a different coating. We can identify the questions that affect the price before the design is settled."
      ]
    }
  ],
  "gallery": [
    {
      "src": "/projects/hive-langley/arches.jpg",
      "alt": "Two arched openings aligned down the corridor at The Hive in Langley.",
      "caption": "Two arched openings aligned down the corridor. Photo by Mason McKenzie / Rambo Wall & Ceiling Limited."
    },
    {
      "src": "/projects/hive-langley/hall.jpg",
      "alt": "Ladder beneath exposed services in the hall at The Hive in Langley.",
      "caption": "Ladder beneath exposed services in the hall. Photo by Mason McKenzie / Rambo Wall & Ceiling Limited."
    },
    {
      "src": "/projects/hive-langley/board.jpg",
      "alt": "Joint treatment on the walls and boarded ceiling of a small room at The Hive in Langley.",
      "caption": "Joint treatment on the walls and boarded ceiling of a small room. Photo by Mason McKenzie / Rambo Wall & Ceiling Limited."
    },
    {
      "src": "/projects/hive-langley/opening.jpg",
      "alt": "View into a shaded room with fastener patches on the back wall at The Hive in Langley.",
      "caption": "View into a shaded room with fastener patches on the back wall. Photo by Mason McKenzie / Rambo Wall & Ceiling Limited."
    },
    {
      "src": "/projects/hive-langley/services.jpg",
      "alt": "Round duct and cartons visible through a square opening at The Hive in Langley.",
      "caption": "Round duct and cartons visible through a square opening. Photo by Mason McKenzie / Rambo Wall & Ceiling Limited."
    },
    {
      "src": "/projects/hive-langley/materials.jpg",
      "alt": "Stacked materials inside a framed doorway at The Hive in Langley.",
      "caption": "Stacked materials inside a framed doorway. Photo by Mason McKenzie / Rambo Wall & Ceiling Limited."
    }
  ],
  "faq": [
    {
      "q": "What work is Rambo showing at The Hive?",
      "a": "These eight photographs show drywall installation and finishing in Langley, BC, including the arched corridor openings and a wide recess with rounded corners."
    },
    {
      "q": "Is the drywall ready for paint in these photographs?",
      "a": "The photographs show work in progress. Readiness for primer needs a site review against the specified finish."
    },
    {
      "q": "Who took the photos?",
      "a": "Mason McKenzie / Rambo Wall & Ceiling Limited supplied the December 16, 2026 project photographs."
    }
  ],
  "sources": [
    {
      "label": "CGC Construction Handbook, Chapter 5, Finishing Drywall Systems",
      "href": "https://www.usg.com/content/dam/USG_Marketing_Communications/canada/product_promotional_materials/finished_assets/cgc-construction-handbook-ch05-finishing-drywall-systems-can-en.pdf"
    }
  ],
  "relatedLinks": [
    {
      "label": "Commercial drywall services",
      "href": "/commercial-drywall-contractor-lower-mainland"
    },
    {
      "label": "More Rambo projects",
      "href": "/projects"
    }
  ]
},
"compare-t-bar-ceiling-quotes-vancouver-office": {
  "intro": "Two contractors walk through the same office. One sends a price for replacing 24 stained ceiling tiles. The other prices a new ceiling across reception. Both quotes say “T-bar ceiling work” at the top. Before you compare the totals, ask each contractor where the work stops.",
  "sections": [
    {
      "heading": "Draw the boundary at the doorway",
      "paragraphs": [
        "Imagine a Vancouver office where reception opens onto a corridor. The same white ceiling runs through both spaces. Twenty damaged panels are over the waiting area and four are around the corner. From the front desk, you can see all the way to the elevators.",
        "If you ask for “reception only,” the four corridor panels may disappear from the estimate. Mark them separately on a floor plan. Circle the doorway where you want any change in finish to happen. Send both bidders the same marked copy.",
        "For this example, ask for two prices. The first covers the 24 individual panels. The second covers every panel in reception plus the four damaged panels in the corridor. That gives you a price for the choice you actually have to make."
      ]
    },
    {
      "heading": "Separate the panels from the grid",
      "paragraphs": [
        "Look at the metal lines between the tiles. Does the quote leave them in place? An allowance for new panels tells you little about how the contractor has treated bent grid, a new partition or the trim along the perimeter.",
        "Ask the estimator to mark any sections of grid they expect to replace. If they need a site visit before they can decide what to reuse, put that visit on your list of open questions. A blank line in a quote can be easy to mistake for work included at no charge."
      ]
    },
    {
      "heading": "Compare a sample from the front desk",
      "paragraphs": [
        "A white panel can look quite different beside an older tile. Ask for the manufacturer, product number, size and edge profile on each proposal. Have the contractor show you the proposed sample beside an existing panel under the office lights.",
        "Look from the front desk and then from the entrance. If the difference bothers you, the price for replacing all the reception panels is now useful. Keep a photo of the selected sample with its label so the person placing the order knows which finish you approved."
      ]
    },
    {
      "heading": "Copy these questions into the quote request",
      "paragraphs": [
        "Give each bidder the same work window. For example, your building manager might allow deliveries during the day while the tenant wants work in reception to start after the last appointment. Ask how that affects the number of visits."
      ],
      "list": [
        "Which rooms and panel counts are included in each price?",
        "What stays in place, and what grid or perimeter repairs have you priced?",
        "Who books the freight elevator, moves the reception furniture and arranges access?",
        "Does the total cover evening labour, removal of old tiles and cleanup before opening?",
        "How many spare panels will you leave, and where will you put them?"
      ]
    },
    {
      "heading": "Write down the decision before ordering",
      "paragraphs": [
        "A useful approval can be as short as “Replace all reception panels up to the corridor doorway and the four marked corridor tiles. Keep the existing grid, subject to the repairs listed in the revised quote. Use the sample approved on Tuesday.” Add the quote number, revision date and product code.",
        "Keep the marked plan and the accepted quote together. When the building manager calls about the corridor, you can point to the four panels on the plan without reopening the entire estimate."
      ]
    }
  ],
  "faq": [
    {
      "q": "Should I compare the price per square foot?",
      "a": "First check that both prices cover the same area, materials and work hours. A small repair visit and a full room replacement have different scopes. Compare the total for each option separately."
    },
    {
      "q": "What if the original ceiling tile is discontinued?",
      "a": "Ask for a sample of the proposed substitute and a separate price for replacing a complete visible area. Record which option you accept before placing the order."
    }
  ],
  "relatedLinks": [
    {
      "label": "See the grid before the panels in a Vancouver commercial ceiling",
      "href": "/blog/vancouver-commercial-tbar-grid-before-panels"
    }
  ]
},
"measure-photograph-before-baffle-or-feature-wall": {
  "intro": "A baffle or a feature wall is easier to discuss when the room is already on record. Ceiling height, a doorway that has to stay, and what is already on the wall change the questions an installer can answer. Send those records with the enquiry. These are questions for the installer. They are not instructions for electrical work, structural changes, or deciding whether a wall carries a load.",
  "sections": [
    {
      "heading": "Record the ceiling height in this room",
      "paragraphs": [
        "Measure from the finished floor to the ceiling, and photograph the tape in the frame so the number stays with the place you measured. If the ceiling is not one flat plane, also measure the lowest point you can see, such as a beam, bulkhead, soffit or slope, and photograph that point.",
        "Ask the installer which heights they need before they talk about baffles or a tall feature. Use the numbers from this room. A dimension from another project, or from a product photograph, does not describe the space you are asking about."
      ],
      "photo": {
        "src": "/guides/measure-before-baffle/record-the-room.png",
        "alt": "Original Rambo planning diagram with three records: ceiling height, a doorway to keep, and what is already on the wall.",
        "caption": "Original Rambo planning diagram, drawn in the same graphic pattern as the site’s T-bar planning diagrams. It lists what to record before an enquiry. It is a site graphic, not a photograph of a customer project, and it is not a scaled construction detail."
      }
    },
    {
      "heading": "Photograph a doorway you must keep",
      "paragraphs": [
        "If a door, an opening, or a path through the room has to remain, say so in the first message. Photograph the opening from both sides. Include the frame and the floor, and note whether the door swings into the area where the baffle or feature wall would sit.",
        "Ask the installer how that opening should appear on the layout they are pricing. The photographs describe the opening you need to keep. They are not a method for moving, widening, or supporting it."
      ]
    },
    {
      "heading": "Show what is already on the wall",
      "paragraphs": [
        "Photograph the whole wall, then the things attached to it: switches, outlets, thermostats, cabinets, mirrors, rails, or finishes you want to keep. Name what you can see. Leave covers in place.",
        "Mark anything that must stay, either in the photo or in a short note. Ask the installer which of those items their scope can work around, and which questions belong with the people who own them. Wiring, plumbing, and whether a wall is load-bearing stay with the qualified people responsible for that work."
      ]
    },
    {
      "heading": "Send the installer one clear package",
      "paragraphs": [
        "Include the city or neighbourhood, how the room is used, the photographs, the ceiling heights you measured, and which doorway and wall items must stay. If a designer has a sketch, send it and say what is still undecided.",
        "Call or text Mason at 778-773-2790, or email rambowallceiling@gmail.com. Rambo can discuss the installation questions for a baffle or feature wall in Greater Vancouver. The photographs start that conversation. They do not establish a product, an acoustic result, or a construction detail for a specific job."
      ]
    }
  ],
  "faq": [
    {
      "q": "Should the enquiry include dimensions from a similar project?",
      "a": "No. Send the heights and photographs from the room you are asking about. Another job’s dimensions do not stand in for this room, and this article does not publish a sample room as a real project."
    },
    {
      "q": "Will these photos show whether the wall is load-bearing, or whether an outlet can move?",
      "a": "No. The photos describe what is visible. Electrical, structural, and load-bearing decisions belong with the qualified people responsible for that work. Ask the installer which records they need, and leave those decisions with the right parties."
    },
    {
      "q": "What should the first message include?",
      "a": "The room’s use, the ceiling heights with the photos that show where you measured, any doorway that must stay, and what is already on the wall that must stay. Add your city and how to reach you."
    }
  ],
  "relatedLinks": [
    {
      "label": "Rambo acoustic ceiling services",
      "href": "/acoustic-ceiling-contractors"
    },
    {
      "label": "Acoustic ceiling baffles: start with the room’s echo",
      "href": "/blog/acoustic-ceiling-baffles-vancouver-room-echo"
    }
  ]
},
"acoustic-ceiling-baffles-vancouver-room-echo": {
  "intro": "In an open office, a conversation can be easy to hear at the table and still leave a wash of sound across the room. Suspended acoustic baffles give designers a way to add sound-absorbing surfaces while keeping parts of the overhead structure visible. The first question for a Greater Vancouver tenant improvement is where listeners are struggling and what they are hearing.",
  "sections": [
    {
      "heading": "Describe the sound from the listener’s seat",
      "paragraphs": [
        "Stand where the problem happens. Is a presenter hard to follow because syllables linger? Can staff hear a private conversation through a closed meeting-room wall? Absorptive baffles can help control reflections inside a room. Speech passing through a wall, door or open ceiling path calls for a different investigation. Put both observations in the brief if both occur."
      ]
    },
    {
      "heading": "Compare the proposed array with the tested one",
      "paragraphs": [
        "Ask the supplier for absorption data for the exact product. Check the blade depth, spacing and mounting arrangement against the quotation. Two proposals with the same number of blades can cover different areas and present different amounts of absorbent material. A photograph such as Rambo’s Bentall 5 installation shows the layout and finish; it cannot establish the acoustic result for another room."
      ]
    },
    {
      "heading": "Mark a typical bay and the awkward bay",
      "paragraphs": [
        "On the reflected ceiling plan, draw one repeat of the intended pattern, then draw the bay where a light, diffuser or access point interrupts it. Show the blade direction and bottom elevation on both. This gives the ceiling installer and the other trades something specific to price and coordinate before anyone orders a full run."
      ]
    }
  ],
  "faq": [
    {
      "q": "What should we send for an initial estimate?",
      "a": "Send the room dimensions, ceiling heights, intended use, photos from floor level and the reflected ceiling plan if available. Mark the listening position and any equipment that needs ongoing access."
    }
  ],
  "relatedLinks": [
    {
      "label": "Rambo acoustic ceiling services",
      "href": "/acoustic-ceiling-contractors"
    }
  ]
},
"cascades-casino-delta-tbar-ceiling":{"intro": "A large ceiling reads differently when it extends across an open floor rather than a small enclosed office. Mason McKenzie identified these three photographs as Rambo’s T-bar ceiling work over the casino floor at Cascades Casino in Delta. They show a broad ceiling plane with light and dark panels, lighting openings and columns extending through the room. The floor is still being fitted out in the photographs. Supplied November 1, 2026, the set is a project record, not an announcement of the venue’s opening or the completion of Rambo’s package.", "sections": [{"heading": "A ceiling pattern across a broad floor", "paragraphs": ["The wide views show rows of rectangular ceiling modules continuing across the interior. Darker panels interrupt the lighter field, while circular and rectangular openings add another layer to the ceiling pattern. Columns help show the scale of the room and the relationship between the overhead finish and the floor below.", "The photographs make the visible arrangement understandable without identifying a panel manufacturer or acoustic classification. For a similar large interior, the reflected ceiling plan should show the intended pattern and interfaces so that the installer and other trades review the same layout."], "photo": {"src": "/projects/nov2-ceilings/cascades-2.webp", "alt": "A wider view of the patterned T-bar ceiling and columns over the Cascades Casino Delta floor.", "caption": "A wider view of the patterned T-bar ceiling and columns over the Cascades Casino Delta floor. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Supplied November 1, 2026; installation date not confirmed."}}, {"heading": "The room below is part of the record", "paragraphs": ["Carpet is visible in parts of the room, with other areas protected or still being worked on. Materials remain on the floor. The combination of ceiling views and the surrounding fit-out records the construction setting more clearly than a tightly cropped image of panels alone.", "These photographs do not establish whether the venue was operating, which trades were present, or the agreed construction sequence. When planning work in a comparable hospitality or entertainment interior, identify the working areas and access requirements explicitly rather than assume they can be read from another project’s photographs."], "photo": {"src": "/projects/nov2-ceilings/cascades-3.webp", "alt": "Ceiling panels and lighting above the casino floor during the fit-out stage.", "caption": "Ceiling panels and lighting above the casino floor during the fit-out stage. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Supplied November 1, 2026; installation date not confirmed."}}, {"heading": "Coordinate the visible openings", "paragraphs": ["A repeated ceiling field makes openings and transitions easy to notice. On a new project, lighting, diffusers, access needs and the ceiling module belong in the same coordination discussion. The responsible project team should establish their locations and any performance requirements in the design documents.", "The supplied images identify the installation appearance, not the full system specification or the responsibility for each fitting. Rambo’s documented contribution here is the T-bar ceiling described by Mason; this article does not assign the venue’s broader design or construction work to Rambo."]}, {"heading": "Discuss your own commercial ceiling", "paragraphs": ["For a casino, hospitality venue or other large commercial interior, send the ceiling drawings, selected grid and panel information, approximate area and intended schedule. Include the site access and protection requirements, plus the person coordinating the overhead services.", "Contact Rambo Wall & Ceiling Limited directly: call 778-773-2790, email rambowallceiling@gmail.com. Mason supplied and identified the project photography. No customer endorsement, measured acoustic result, fire classification or final inspection is implied by this photo story."]}], "faq": [{"q": "Who identified the Cascades Casino project?", "a": "Mason McKenzie of Rambo Wall & Ceiling Limited identified the work as a T-bar ceiling over the casino floor at Cascades Casino, Delta."}, {"q": "Is November 1 the installation date?", "a": "No. It is the date the photographs were supplied. The installation and completion dates were not confirmed."}], "relatedLinks": [{"label": "Discuss a commercial ceiling installation", "href": "/acoustic-ceiling-contractors"}, {"label": "More Rambo project records", "href": "/projects"}]},
"surrey-packing-warehouse-tbar-installation":{"intro": "A packing warehouse needs its ceiling layout to work with the space below and the services above. Mason McKenzie identified these four photographs as Rambo’s T-bar installation at a packing warehouse in Surrey. The set shows the open suspended grid across a tall interior, with linear lighting, overhead construction and installation equipment still visible. Supplied on November 1, 2026, the photographs record a stage of the work; their arrival date is not an installation or completion date.", "sections": [{"heading": "An open grid makes the ceiling plane visible", "paragraphs": ["Looking along the room, the repeated grid lines establish a ceiling plane beneath the higher roof structure. The long light fittings provide another line of reference through the space. With the panels absent in these views, the relationship between the grid and the construction above remains visible.", "This is useful context for a commercial ceiling enquiry. An overall view shows the room’s proportions and the direction of the installation; a ceiling plan supplies the dimensions and intended module. Neither a photograph nor a room label alone establishes the specified grid, suspension details or panel selection."], "photo": {"src": "/projects/nov2-ceilings/surrey-2.webp", "alt": "Open T-bar grid and linear lights along the packing warehouse interior in Surrey.", "caption": "Open T-bar grid and linear lights along the packing warehouse interior in Surrey. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Supplied November 1, 2026; installation date not confirmed."}}, {"heading": "Read the edges as well as the centre", "paragraphs": ["The views toward the walls show how the ceiling area meets the surrounding interior. Equipment and materials remain on the floor, and the open grid continues overhead. These details place the photographs in an installation setting rather than presenting the room as a finished operating warehouse.", "For a similar space, include photographs of wall junctions and changes in ceiling level with the overall room view. Identify doors, openings and any proposed partitions on the drawings. The installer can then review the ceiling scope against a defined space rather than estimate its boundaries from a single upward photograph."], "photo": {"src": "/projects/nov2-ceilings/surrey-3.webp", "alt": "The warehouse ceiling grid in relation to the side walls and overhead services.", "caption": "The warehouse ceiling grid in relation to the side walls and overhead services. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Supplied November 1, 2026; installation date not confirmed."}}, {"heading": "Allow for installation access", "paragraphs": ["A scissor lift appears in the supplied set. It provides a visible reminder that access beneath the ceiling is part of planning the installation. The photographs do not establish the lift specification, the working height or any site-specific operating requirements.", "When asking Rambo to price warehouse ceiling work, explain the access arrangements, delivery restrictions and intended sequence. State whether other work will occupy the floor area, and identify who will coordinate the overhead services. Those practical details help define the work to review alongside the reflected ceiling plan."], "photo": {"src": "/projects/nov2-ceilings/surrey-4.webp", "alt": "A long view of the open ceiling grid with installation equipment below.", "caption": "A long view of the open ceiling grid with installation equipment below. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Supplied November 1, 2026; installation date not confirmed."}}, {"heading": "Bring a defined packing warehouse scope", "paragraphs": ["Mason’s description establishes Surrey, the packing warehouse setting and the T-bar installation. A customer name, precise site address, product model, tested acoustic result and completion date were not supplied for publication. This story keeps the project identification at that confirmed level.", "For a comparable warehouse or commercial interior, send Rambo your city, ceiling area, current drawings, grid and panel specification if selected, access conditions and intended schedule. Call 778-773-2790, email rambowallceiling@gmail.com to discuss the actual installation package."]}], "faq": [{"q": "Where was this T-bar work identified?", "a": "Mason McKenzie identified the project as a packing warehouse in Surrey. No customer address is published."}, {"q": "Do these photos show a finished ceiling?", "a": "They show an open-grid installation stage. No completion date or final approval is claimed."}], "relatedLinks": [{"label": "Commercial acoustic and T-bar ceiling enquiries", "href": "/acoustic-ceiling-contractors"}, {"label": "Explore Rambo’s project photographs", "href": "/projects"}]},
"tbar-ceiling-planning-height-access-fire-seismic":{"intro": "A good T-bar ceiling starts with the space above it. Before choosing a tile, establish the finished ceiling level, how the overhead services will be reached and which performance documents the project needs. For an office fit-out, commercial renovation or residential basement, those decisions affect both the installation scope and the room you will use afterwards. Here is a practical checklist to bring to Mason at Rambo Walls & Ceilings.", "sections": [{"heading": "1. Measure the room before promising a finished height", "paragraphs": ["Record the floor-to-structure height and the lowest ducts, beams, pipes and other obstructions. Then identify the proposed finished ceiling plane on a section or marked-up photograph. A room with one low duct may need a different layout from a room with services spread across the entire ceiling.", "Four inches is not a universal minimum. Armstrong’s residential instructions give a three-inch drop for traditional hanger wire and a four-inch minimum below an existing drywall ceiling; lights can need more space. Its commercial FAQ gives different clearances for panel insertion and tying exposed-grid hanger wires. These examples are system-specific, not a dimension to copy onto every BC project. [1, 2]", "Ask for the selected system’s installation requirements and enough room to insert, remove and service its panels. Whether a basement can retain 7 feet 6 inches—or another useful height—depends on the actual structure, services, proposed use and applicable requirements. A contractor’s experience cannot recover space that the building does not provide."], "photo": {"src": "/guides/tbar-planning/height-access.png", "alt": "Measure the existing obstructions, confirm the system clearance, then establish the finished ceiling level.", "caption": "Original Rambo planning diagram. Three decisions, not a scaled construction detail or a universal minimum drop."}}, {"heading": "2. Make utility access a layout decision", "paragraphs": ["Removable lay-in panels can provide convenient access above the ceiling, but a removable tile is only the start. Identify the valves, junction boxes, dampers and equipment that need attention, then have the responsible trades confirm the opening and working space required.", "Allow for the panel’s removal path and the equipment’s service needs. A crowded bay, fixed fitting or inaccessible perimeter can defeat the intended access. Mark important service locations on the reflected ceiling plan and retain the information for the building operator. Access to electrical, plumbing or HVAC equipment should be handled by the appropriate trade."], "photo": {"src": "/projects/slocan-oct29/20261029_134207.jpg", "alt": "Open ceiling grid and visible overhead services during Rambo’s Slocan installation, photographed October 29, 2026.", "caption": "Open ceiling grid and visible overhead services during Rambo’s Slocan installation, photographed October 29, 2026. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Project photograph illustrates coordination; no product rating or inspection approval is inferred."}}, {"heading": "3. Match the acoustic tile to the actual problem", "paragraphs": ["Describe the room’s use: conversations in an open office, a meeting room, a retail floor and a basement recreation room raise different questions. Ask for the selected panel’s test data, surface finish, humidity limitations and cleaning requirements.", "Sound absorption and sound blocking are different measures. NRC describes absorption; CAC addresses sound transmission through a shared ceiling plenum. A high absorption rating alone does not establish speech privacy or sound isolation between rooms. Walls, doors, penetrations and other sound paths belong in the acoustic discussion too. [3]"]}, {"heading": "4. Confirm the complete fire-resistance assembly", "paragraphs": ["A tile described as suitable for fire-rated construction does not automatically give the room a one-hour ceiling. Fire resistance applies to a complete tested floor/ceiling or roof/ceiling assembly, including the specified components and details. [2]", "Ask the design team to identify the required assembly and its documentation. Confirm compatibility of the grid, panels, suspension, penetrations and any specified protection at openings. Do not substitute a visually similar tile or add material above the panels without checking the approved design. The requirement depends on the building and work proposed; not every suspended ceiling has the same rated role."], "photo": {"src": "/guides/tbar-planning/assembly-coordination.png", "alt": "Coordinate the approved assembly, ceiling layout and service details before installation.", "caption": "Original Rambo coordination graphic. Project-specific drawings and approvals establish the construction requirements."}}, {"heading": "5. Resolve seismic and permit details for the location", "paragraphs": ["For BC projects, confirm the applicable code edition, permit conditions and design responsibilities with the authority having jurisdiction and the project’s qualified professionals. Vancouver has its own Building By-law with local provisions; a generic North American installation chart is not a project approval. [4, 5]", "The required suspension, perimeter treatment, restraints and interfaces with lights, sprinklers and services must come from the applicable design and selected system. Avoid a blanket bracing spacing or perimeter gap copied from another job. Ask who supplies the seismic details and who coordinates the ceiling with the other trades before the installation is priced."]}, {"heading": "6. Include the existing-building conditions", "paragraphs": ["For renovation work, share the age and condition of existing finishes and any available hazardous-materials survey. WorkSafeBC identifies asbestos disturbance as a risk in older-building renovations. Appropriate assessment and work planning belong before disturbing suspect materials, not after ceiling removal begins. [6]", "Also identify occupancy, delivery access, working hours, protection of finishes and disposal responsibilities. These practical conditions help define an estimate; they do not establish a fixed installation time or price."]}, {"heading": "Bring Rambo a clear ceiling enquiry", "paragraphs": ["Tell Mason whether the project is an office, another commercial interior or a residential basement. Send your municipality, approximate ceiling area, existing and desired heights, drawings or site photographs, and intended schedule. Identify acoustic requirements, any fire-resistance assembly, the proposed lighting and the services that need access.", "If selections or professional details are unresolved, say so. A useful next step is to separate the confirmed installation package from the questions still needing design input. Call or text Mason at 778-773-2790, or email rambowallceiling@gmail.com with your plans."], "list": ["Room use and approximate square footage", "Measured heights and lowest overhead obstructions", "Grid, panel and lighting selections—or the decisions still open", "Required access, acoustic intent and assembly documents", "Site location, occupancy, access conditions and intended timing"]}], "sources": [{"label": "[1] Armstrong residential suspended-ceiling installation instructions, page 1: clearances and lighting; checked October 29, 2026", "href": "https://www.armstrongceilings.com/content/dam/armstrongceilings/residential/installation/drop-ceiling-instructions-en.pdf"}, {"label": "[2] Armstrong commercial installation FAQs: panel clearance, exposed-grid hanger clearance and complete fire-resistance assemblies; checked October 29, 2026", "href": "https://www.armstrongceilings.com/commercial/en/technical-downloads/ceiling-installation-painting-faqs.html"}, {"label": "[3] Armstrong: sound absorption and sound blocking (NRC and CAC); checked October 29, 2026", "href": "https://www.armstrongceilings.com/commercial/en/performance/total-acoustics.html"}, {"label": "[4] Province of BC: 2024 BC Codes information", "href": "https://www2.gov.bc.ca/gov/content/industry/construction-industry/building-codes-standards/bc-codes/2024-bc-codes"}, {"label": "[5] City of Vancouver: applicable Building By-law and professional guidance; checked October 29, 2026", "href": "https://vancouver.ca/your-government/vancouver-building-bylaw.aspx"}, {"label": "[6] WorkSafeBC: asbestos hazards in demolition, renovation and salvage; checked October 29, 2026", "href": "https://www.worksafebc.com/en/resources/health-safety/hazard-alerts/asbestos-hazards-in-demolition-renovation-and-salvage"}], "faq": [{"q": "Does a T-bar ceiling always need a four-inch drop?", "a": "No. Required clearance depends on the suspension system, panel installation, existing construction, lighting and service access. Confirm the selected manufacturer’s instructions and project details."}, {"q": "Can a basement ceiling stay at 7 feet 6 inches?", "a": "That cannot be promised from a description alone. Measure the room and obstructions, establish the ceiling system and have the applicable height requirements confirmed for the proposed use."}, {"q": "Does an acoustic tile make a ceiling fire-rated?", "a": "Not by itself. A required fire-resistance rating depends on a complete tested assembly and its specified installation details."}, {"q": "What should I send Rambo for a ceiling estimate?", "a": "Send the room use, approximate area, location, measured heights, plans or photographs, selected grid and panels, lighting, access requirements and intended schedule."}]},
"slocan-centre-health-complexity-tbar-installation":{"intro": "A ceiling installation is easiest to understand when the photographs show more than the finished surface. Mason McKenzie supplied these six new photographs on October 29 and identified the work as a T-bar installation at BC Children’s Hospital’s centre for health complexity in Slocan, Vancouver. They show an installation stage: some panels are in place, while other grid areas remain open to the services above. This is a record of the work pictured, rather than an announcement that the ceiling package or the building is complete.", "sections": [{"heading": "Read the grid together with the room", "paragraphs": ["The wide view shows the suspended grid extending across an interior with walls, columns and changes around the room perimeter. Selected white panels help make the future ceiling plane visible; open sections still reveal ductwork, pipework and other overhead construction. The surrounding room remains a working construction space.", "That combination is useful project evidence. A close-up can record a junction, but a wider photograph shows where that junction sits within the room. Neither view alone establishes the complete specification or the responsibilities of each trade."], "photo": {"src": "/projects/slocan-oct29/20261029_134212.jpg", "alt": "A wider installation view connects the open ceiling grid with the room edges and exposed overhead services.", "caption": "A wider installation view connects the open ceiling grid with the room edges and exposed overhead services. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Supplied October 29, 2026; installation-stage record, not a completion announcement."}}, {"heading": "A smaller room tells a different part of the story", "paragraphs": ["The smaller-room photographs show the grid in relation to enclosed walls and a narrower ceiling area. Installed panels alternate with open grid bays. In one view, the daylight opening at the far end helps show the depth and direction of the room. These photographs make the scale and setting of the work easier to read without assigning an unconfirmed room use.", "For a comparable ceiling enquiry, include both an overall room view and the relevant edge or transition. Add the current reflected ceiling plan and the selected grid and panel information. If a product or detail remains undecided, identify it as an open design question rather than asking a photograph to supply the answer."], "photo": {"src": "/projects/slocan-oct29/20261029_134146.jpg", "alt": "T-bar grid and selected ceiling panels above a smaller enclosed room, photographed toward a daylight opening.", "caption": "T-bar grid and selected ceiling panels above a smaller enclosed room, photographed toward a daylight opening. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Supplied October 29, 2026; installation-stage record, not a completion announcement."}}, {"heading": "Keep access and other trades in the same conversation", "paragraphs": ["The open grid areas show why the ceiling finish and the work above it need to be considered together. Project drawings and the responsible team establish the required locations of services, openings, suspension details and access. The photographs do not establish which services are finished or which work belongs to Rambo’s agreed package.", "For your own installation, send the location, ceiling area, current plans, specification, access conditions and intended schedule. Identify who is coordinating the overhead services and how changes will be issued. Clear information gives the installer a practical basis for reviewing the scope; it does not replace the project’s professional design or approval process."], "photo": {"src": "/projects/slocan-oct29/20261029_134207.jpg", "alt": "An upward view records the ceiling grid below exposed ductwork and other services.", "caption": "An upward view records the ceiling grid below exposed ductwork and other services. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Supplied October 29, 2026; installation-stage record, not a completion announcement."}}, {"heading": "Document the stage without overstating the result", "paragraphs": ["Mason’s project identification is the basis for naming the Slocan site here. BC Children’s Hospital Foundation’s public project page independently identifies the centre for health complexity at Slocan Street and East 21st Avenue in Vancouver. The linked public project information provides context; it is not an endorsement of Rambo or this article.", "No panel manufacturer, acoustic rating, fire-resistance classification, inspection sign-off or completion date was supplied with this photo set. Those details are not inferred from the images. The useful record is the actual ceiling installation stage and the questions it helps a future client bring to a project discussion.", "For walls, ceilings and framing enquiries, speak with Mason at 778-773-2790 or use Rambo’s existing email route below. Include your own drawings and site information so the conversation is about your actual scope."]}], "gallery": [{"src": "/projects/slocan-oct29/20261029_134132.jpg", "alt": "A closer room-edge view shows the transition between a finished surrounding surface and the open ceiling area.", "caption": "A closer room-edge view shows the transition between a finished surrounding surface and the open ceiling area. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Supplied October 29, 2026; installation-stage record, not a completion announcement."}, {"src": "/projects/slocan-oct29/20261029_134138.jpg", "alt": "Selected panels sit within the T-bar grid while adjacent bays remain open.", "caption": "Selected panels sit within the T-bar grid while adjacent bays remain open. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited. Supplied October 29, 2026; installation-stage record, not a completion announcement."}], "sources": [{"label": "BC Children’s Hospital Foundation: public Slocan project context (checked October 29, 2026)", "href": "https://www.bcchf.ca/slocan/"}], "faq": [{"q": "Do these photographs show a completed facility?", "a": "No. Mason supplied them as a T-bar installation record. The visible spaces are under construction; neither ceiling completion nor facility opening is claimed."}, {"q": "Who supplied and identified the photographs?", "a": "Mason McKenzie of Rambo Wall & Ceiling Limited supplied all six project photographs on October 29, 2026 and identified the Slocan project."}, {"q": "What should I send for a similar ceiling enquiry?", "a": "Send the project location, current drawings, ceiling area, selected grid and panel information, access conditions and intended schedule. Call Mason at 778-773-2790."}]},
"vancouver-commercial-tbar-grid-before-panels":{"intro": "A finished ceiling is only one view of a commercial interior. This project archive photograph, supplied by Mason McKenzie and identified as a commercial T-bar ceiling in Vancouver, shows the stage before the panels are in place. The open grid frames a dense overhead space of ductwork, piping and other services. It is a useful picture for anyone planning a tenant improvement: the visible finish needs to be considered alongside the work above it. This is an archive feature, not an announcement of a newly completed project. The client, installation date, product specification and performance results have not been confirmed.", "sections": [{"heading": "What the photograph shows", "paragraphs": ["The regular T-bar grid is visible across the room, with the overhead services still exposed. Several rectangular duct drops extend below the higher duct runs, and the surrounding walls help define the future ceiling area. These are observations from the photograph; they do not establish the final panel layout or which trade supplied each element.", "The value of this stage is that it makes the coordination questions easier to see. Where will a panel, light, diffuser or other ceiling element sit? Which locations need to remain accessible? What belongs in the ceiling installer’s package, and what is being completed by another trade? Those answers should come from the project drawings and the people responsible for the work."]}, {"heading": "Start an enquiry with the ceiling plan", "paragraphs": ["For a comparable commercial space, send Rambo the current drawings and location, along with photographs that show the existing overhead conditions. Identify the intended room use, the ceiling area and any parts of the design that are still being decided. A reflected ceiling plan and relevant sections give the team a clearer basis for discussing the package.", "If you have a selected grid, panel or perimeter detail, include the specification. If you do not, flag the selection as unresolved. Pricing a defined installation and discussing an unfinished design are different conversations; identifying the unknowns early helps the enquiry reach the right people."]}, {"heading": "Make the boundaries between trades clear", "paragraphs": ["An open-ceiling photograph does not tell us the contractual responsibilities. For your own project, identify who is responsible for each overhead service and who coordinates its position with the ceiling layout. Ask which information Rambo needs before proceeding with the agreed ceiling work.", "Keep changes visible. A moved fitting or revised ceiling detail should be reflected in the information used for pricing and coordination. The point is to make the scope understandable, rather than expect a photograph to answer questions that belong in the drawings, specification or project discussion."]}, {"heading": "Plan the visible finish and future access together", "paragraphs": ["Bring the desired appearance into the same conversation as the practical requirements. Discuss the module, panel edge, perimeter, transitions and any changes in level shown in the design. Identify the places where access above the ceiling is required and have the responsible project team confirm the arrangement.", "The photograph is not evidence of a particular acoustic result, fire rating or code approval. Where your project requires documented performance, include the applicable design requirements and product information in the enquiry. Rambo can then discuss the installation scope against the documents supplied, without relying on an assumed specification."]}, {"heading": "Bring your next Vancouver ceiling to Rambo", "paragraphs": ["Rambo Wall & Ceiling Limited handles commercial walls, ceilings and framing enquiries across Vancouver and the Lower Mainland. For a T-bar ceiling, send the team your drawings, project location, intended schedule and the scope you need priced. Explain whether the space is an existing interior or part of a wider tenant improvement.", "Explore the related T-bar installation story and the commercial ceiling gallery for more examples from the team’s archive. For a project-specific discussion, use the Rambo contact card on this page, call the office at 778-773-2790 or email rambowallceiling@gmail.com. The photograph starts the conversation; your own project information establishes the work to review."]}], "faq": [{"q": "Is this a newly completed Vancouver project?", "a": "No. This is a project archive photograph supplied by Mason McKenzie. The installation date and client have not been confirmed, and the image shows an open-grid stage rather than a finished panelled ceiling."}, {"q": "Can the photo establish the ceiling system or acoustic performance?", "a": "No. The photograph does not identify the complete product specification or a measured performance result. Provide the design and product documents for your own project."}, {"q": "What should I send for a commercial T-bar ceiling enquiry?", "a": "Send your location, current drawings, ceiling area and intended schedule, plus the selected grid and panel information if available. Identify unresolved details and any coordination or access questions."}]},
"tbar-ceilings-acoustic-spray-insulation-coordination":{"intro": "An acoustic ceiling is more useful when the work above it has been considered before the last panel goes in. If a designer proposes spray-applied acoustic treatment together with a suspended T-bar ceiling, Rambo’s installation package needs to connect with that plan: where the grid hangs, what the panel schedule says, how services remain accessible and when the overhead work can proceed. This is a coordination guide for Vancouver and Lower Mainland enquiries, not a claim that the pictured Rambo project includes a PSI installation or a tested combined acoustic system.", "gallery": [], "sections": [{"heading": "Agree the acoustic brief before pricing the finish", "paragraphs": ["Tell the team what is wrong with the existing room or what the new space needs to achieve. Is speech difficult to follow because the room is lively? Can conversations be heard through an adjoining office? Is equipment noise entering through a grille? These are different starting points. Record the room use, ceiling height and adjoining spaces, and have the design team establish any required performance criteria.", "A request for ‘good acoustics’ alone leaves too much interpretation in a tender. The installer needs a specified ceiling package and clearly identified unresolved design questions. A manufacturer’s product report can support a selection, but it is not a measurement of the whole finished room."]}, {"heading": "Show the ceiling and spray locations in section", "paragraphs": ["A reflected ceiling plan establishes the visible layout. A section helps explain the relationship to the structure, services, partitions and proposed upper treatment. Identify whether the T-bar ceiling is continuous, floating or partly open, and where the spray will remain exposed to room sound.", "Do not ask the trades to add separate absorption figures into a new combined rating. The designer needs to assess the actual arrangement. If the specification changes during pricing, issue that change to both the spray applicator and the ceiling installer so the two packages still describe the same design."]}, {"heading": "Define the ceiling package Rambo is pricing", "paragraphs": ["Confirm the selected grid and compatible panel, module, edge, finish, perimeter and suspension details. Identify changes in level, floating edges, bulkheads and transitions to other finishes. Add the reflected ceiling plan and relevant sections to the enquiry.", "The Autodesk office photograph shows Rambo’s floating painted T-bar ceiling with Axiom trim during installation. It is a useful example of why the visible perimeter and overhead zone need coordination. It does not identify the coating above as a particular acoustic spray or establish a room rating. Use it as a visual reference, then specify the actual assembly needed for your own building."]}, {"heading": "Set an order of work that keeps access practical", "paragraphs": ["The sequence should follow the selected products, site conditions and project requirements. Ask the team when substrate review, spray preparation, application, relevant inspections, suspension work and final panels are to occur. Identify who protects completed work and who repairs damage caused by later trades.", "Agree access routes, working heights, equipment, occupied-area restrictions and cleanup responsibilities before the schedule is fixed. Required drying or curing conditions come from the proposed material’s instructions, not a generic time allowance. Do not close the ceiling while a known above-ceiling issue is waiting for review."]}, {"heading": "Make service access part of the layout", "paragraphs": ["Lights, sprinklers, diffusers, speakers and equipment access share the ceiling plane. Their positions should be coordinated with the grid rather than left as field compromises. Ask the design team to confirm required supports, clearances and any assembly-specific details.", "Keep maintenance access realistic. A removable panel helps only if the equipment can actually be reached and the panel can be removed without disrupting adjacent work. Record the agreed access points in the handover information. Where a privacy requirement depends on the ceiling and plenum, later service changes should be reviewed against that design."]}, {"heading": "Use the correct evidence for the acoustic claim", "paragraphs": ["NRC is an absorption rating; CAC and STC address different transmission arrangements. Armstrong’s linked performance FAQ explains these terms. A high-NRC surface does not, by itself, demonstrate confidential speech privacy between rooms. Ask for the test or assessment that corresponds to the actual objective.", "The spray scope and the ceiling scope can contribute to a coordinated design, but neither business should promise an unsupported combined result. The relevant designer or acoustic consultant should resolve the target, assembly and verification requirements. Rambo’s quotation can then identify the installation it includes and the assumptions that still need confirmation."]}, {"heading": "Send one useful package to each business", "paragraphs": ["For Rambo’s suspended-ceiling enquiry, send the city, ceiling area and height, current drawings, panel and grid schedule, access restrictions and target programme. Include the spray-treatment information where it affects the ceiling work. Call 778-773-2790 or email rambowallceiling@gmail.com to discuss Rambo’s scope and availability.", "For a PSI spray enquiry, follow the WeSprayIt companion guide to the performing business’s direct contacts. ACUSTIQ’s companion article helps organise the acoustic-system questions. Keeping the contacts and scopes separate makes the quotation clearer without implying that either contractor has accepted the other’s work. Source information checked October 23, 2026."]}], "sources": [{"label": "WeSprayIt / PSI: acoustic spray insulation and T-bar ceilings", "href": "https://wesprayit.ca/guides/spray-insulation-tbar-ceilings-acoustic-performance"}, {"label": "ACUSTIQ: specify spray treatment, ceiling and sound path", "href": "https://www.acustiq.ca/insights/spray-insulation-suspended-ceiling-acoustic-design"}, {"label": "Rambo’s existing T-bar ceiling guide", "href": "https://www.rambowalls.com/blog/tbar-ceilings-residential-commercial-vancouver"}, {"label": "Autodesk: the original Rambo floating-ceiling project record", "href": "https://www.rambowalls.com/project/autodesk-floating-ceiling"}, {"label": "Armstrong: acoustic rating definitions", "href": "https://www.armstrongceilings.com/commercial/en/technical-downloads/ceiling-performance-faqs.html"}], "faq": [{"q": "Can acoustic spray and a T-bar ceiling be used in the same project?", "a": "They can form parts of a coordinated design, subject to the selected products and assembly. The designer should establish the intended performance, spray location, ceiling arrangement and relevant evidence before installation is priced."}, {"q": "Does the photograph prove a PSI and Rambo acoustic installation?", "a": "No. The photograph records Rambo’s Autodesk floating-ceiling work. It does not identify the visible coating, its installer or a measured acoustic result, and no PSI involvement is claimed."}, {"q": "Who quotes the suspended-ceiling installation?", "a": "Contact Rambo at 778-773-2790 or rambowallceiling@gmail.com with the current plans, selected system, city, area, access and schedule. The WeSprayIt companion guide provides PSI’s direct contacts for a separate spray enquiry."}]},
"commercial-ceiling-details-from-rambo-projects":{"intro":"Mason’s latest project photographs show several ways to give a commercial ceiling its own character. Floating T-bar defines an area with a finished perimeter. Cassette baffles create a repeated overhead pattern. Wood slats bring a strong direction to an interior. These are photographs of Rambo’s work, shared as examples to help start a project conversation.","gallery":[{"src":"/projects/mason-oct21/autodesk-floating-tbar.jpg","alt":"Floating painted T-bar ceiling at the Autodesk office in Vancouver.","caption":"Autodesk office, Vancouver: floating painted T-bar with perimeter trim. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited."},{"src":"/projects/mason-oct21/bmo-lougheed-wood-ceiling.jpg","alt":"Custom wood slat ceiling at BMO Lougheed Mall.","caption":"BMO Lougheed Mall, Burnaby: custom wood slat ceiling installation. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited."}],"sections":[{"heading":"Floating T-bar: make the perimeter part of the plan","paragraphs":["At the Autodesk office in Vancouver, Mason identifies a custom painted floating T-bar installation with Axiom trim. The visible perimeter is part of the ceiling’s appearance, so it belongs in the design discussion from the start.","For a similar ceiling, provide the reflected ceiling plan, elevations and selected system. Confirm how lights, suspension points and adjoining finishes meet the edge before installation begins."]},{"heading":"Cassette baffles: look at the spacing","paragraphs":["The Teck Resources photographs from Bentall 5 in Vancouver show a custom cassette baffle installation. Repeated elements create a distinct pattern across the overhead space.","Bring the intended layout, ceiling height and product information to the quotation discussion. Coordinate lighting and services with the pattern. Product data and the project specification establish performance; the photographs show the appearance of the installation."]},{"heading":"Wood slats: carry the lines through the room","paragraphs":["Mason’s BMO Lougheed Mall photographs document a custom wood slat ceiling. His separate Government of Canada office photographs from Robson Street in Vancouver show another wood slat installation.","Direction, spacing and the transitions at walls affect how the ceiling reads from below. Confirm the specified finish and the way lights, sprinklers and access points fit into the layout with the design team."]},{"heading":"Send the details that help Rambo quote","paragraphs":["Share the site location, current drawings, approximate ceiling area and height, selected product, access conditions and intended schedule. Photos of the existing space help explain constraints.","Text 778-773-2790 or email rambowallceiling@gmail.com with your drawings and project details. Explore the individual project pages below for more photographs and the project collages."]}],"sources":[{"label":"Autodesk floating ceiling project","href":"https://www.rambowalls.com/project/autodesk-floating-ceiling"},{"label":"Teck cassette baffle project","href":"https://www.rambowalls.com/project/teck-cassette-baffles"},{"label":"BMO Lougheed wood ceiling project","href":"https://www.rambowalls.com/project/bmo-lougheed-wood-ceiling"},{"label":"Robson wood slat ceiling project","href":"https://www.rambowalls.com/project/robson-wood-slat-ceiling"}],"faq":[{"q":"Are these product catalogue images?","a":"No. Mason McKenzie supplied these photographs of Rambo Wall & Ceiling Limited’s project work. Confirm the current manufacturer, model and specification for your own project."},{"q":"How do I request a ceiling quote?","a":"Text 778-773-2790 or email rambowallceiling@gmail.com with your location, plans or photos, ceiling system and schedule."}]},
"metro-vancouver-tenant-improvements-walls-ceilings-planning":{"intro":"A landlord’s improvement allowance can help make a commercial move possible. The construction scope determines how far that contribution goes. For tenants comparing Metro Vancouver office spaces, the useful question is what must change before the business can operate comfortably. An existing fit-out may offer a starting point, but partitions, finishes and ceilings still need to suit the next occupant.","sections":[{"heading":"Start with what can stay","paragraphs":["Before planning demolition, review the existing layout with the project’s design and construction team.","Which rooms work? Which partitions must move? Can the ceiling grid remain? Where will new doors, lighting and building services affect the walls?","Reusing suitable elements may reduce work. Keeping unsuitable elements can create awkward layouts and expensive alterations later. Make the decision from the actual space and approved design."]},{"heading":"Define the wall and ceiling scope","paragraphs":["A useful quotation needs more than floor area and a desired completion date.","Identify partition locations, wall heights, door openings, finish expectations and ceiling systems. Have the design team confirm any required fire-resistance or acoustic performance.","For sound control, discuss the whole assembly. Doors, glazing, penetrations and adjoining construction matter alongside the wall itself. A material label alone does not establish the performance of a completed room."]},{"heading":"Coordinate before closing up","paragraphs":["Wall and ceiling work intersects with electrical, mechanical, sprinkler and other services.","Confirm where access is needed, which inspections must occur and when the area can be closed. Late changes above a finished ceiling or behind completed drywall can affect several trades.","For an occupied building, include delivery routes, protection, working hours, waste removal and building-management requirements in the discussion."]},{"heading":"Check the permit route","paragraphs":["Vancouver’s Tenant Improvement Program provides an expedited route for eligible minor office renovations in qualifying commercial buildings. It is not a blanket fast-track for every commercial alteration. Confirm eligibility with the project team and City.","A permit pathway helps organise approvals; it does not replace complete drawings, coordinated construction or required inspections."]},{"heading":"Bring Rambo a clear package","paragraphs":["Rambo Walls & Ceilings specialises in steel stud framing, drywall and suspended ceilings. Bring the current drawings, site photographs, specifications, access requirements and intended schedule so the relevant scope can be reviewed.","A useful allowance starts the conversation. A clear walls-and-ceilings package helps turn it into work that can be priced and coordinated."]}],"faq":[{"q":"Does Vancouver TIPs cover every commercial renovation?","a":"No. The City describes a dedicated route for eligible minor office renovations in qualifying commercial buildings. Confirm the building and proposed scope before relying on it."},{"q":"What should I send Rambo for a tenant-improvement quote?","a":"Send the current drawings, site location, wall and ceiling specifications, photographs, access requirements and intended schedule. Call 778-773-2790 or email rambowallceiling@gmail.com."}],"sources":[{"label":"City of Vancouver: Tenant Improvement Program (TIPs)","href":"https://vancouver.ca/home-property-development/tenant-improvement-program.aspx"}]},
"the-post-celebration-ceiling-panels":{"intro": "A ceiling can bring order to a busy interior without hiding every part of the building above it. At The Post, Rambo’s project photographs show a linear installation that Mason McKenzie identifies as 2 × 8-foot Celebration panels. The repeated white elements give the space a clear direction while lighting and services remain part of the overhead design.", "sections": [{"heading": "Start with the look you want", "paragraphs": ["The long panel lines draw the eye through the interior. For an owner planning a similar feature, a reflected ceiling plan and a few reference images help explain the intended spacing, direction and relationship to the walls. A ceiling finish should be selected together with the lighting, rather than treated as a final decorative purchase.", "Bring the actual product name and panel dimensions to your enquiry. Different ceiling systems can look similar in a photograph while requiring different supports, trims and installation details."]}, {"heading": "Plan what happens above the panels", "paragraphs": ["Ask how the design will accommodate lights, sprinklers, air distribution and future access. The project team needs room to install and maintain those items without losing the ceiling pattern you chose.", "The photograph illustrates the finished appearance in the area shown. It does not establish an acoustic rating, a fire rating or the specification for another building. Those requirements belong in your project documents."]}, {"heading": "Ask Rambo about your ceiling", "paragraphs": ["Send your ceiling area, location, drawings or photographs, and the panel system you are considering. Rambo can discuss the installation scope and the information needed for a project-specific quote."]}], "faq": [{"q": "Who supplied these project photographs?", "a": "Mason McKenzie of Rambo Wall & Ceiling Limited supplied the photographs and project description."}, {"q": "How do I ask Rambo about similar work?", "a": "Call 778-773-2790 or email rambowallceiling@gmail.com with your location, drawings or photos, and the work you need."}], "gallery": []},"popeyes-vancouver-restaurant-steel-stud-framing":{"intro": "The finished restaurant starts with the walls you cannot yet see. Mason McKenzie’s Popeyes Vancouver photograph shows exposed steel framing and overhead coordination during construction. It is a useful view for restaurant owners deciding how a new layout will become a workable interior.", "sections": [{"heading": "Get the layout right before closing the walls", "paragraphs": ["Dining areas, customer circulation, staff access and the service counter all compete for floor space. Review the plan at the framing stage so doorways, sight lines and circulation can be checked before the walls are boarded.", "A photograph cannot confirm a complete restaurant subcontract. The image featured here documents framing in progress; kitchen equipment, ventilation, plumbing and the full renovation are separate scopes to confirm with the project team."]}, {"heading": "Make the wall package clear", "paragraphs": ["Ask for a quote that identifies the wall types, heights, board layers, insulation where specified, and backing for items attached to the walls. Share the latest drawings rather than relying on a room count alone.", "Wall-mounted screens, shelves and joinery can need preparation before boarding. Identify those locations early and agree who is responsible for the supporting details."]}, {"heading": "Allow time for the next finishes", "paragraphs": ["Discuss how framing, service work, inspections where required and drywall will be sequenced. Your opening plan needs to allow for more than installing the studs.", "For a similar Vancouver interior, send Rambo the site location, current plans and your intended opening timeline. The team can review the framing and wall-work requirements with you."]}], "faq": [{"q": "Who supplied these project photographs?", "a": "Mason McKenzie of Rambo Wall & Ceiling Limited supplied the photographs and project description."}, {"q": "How do I ask Rambo about similar work?", "a": "Call 778-773-2790 or email rambowallceiling@gmail.com with your location, drawings or photos, and the work you need."}], "gallery": []},"downtown-thai-restaurant-wood-baffle-ceiling":{"intro": "A warm ceiling can change how a restaurant feels as soon as guests enter. Mason’s photographs of a downtown Thai restaurant show wood baffles being installed beneath a dark overhead space. The contrast makes the timber elements stand out and gives the room a more deliberate, welcoming character.", "sections": [{"heading": "Use the ceiling to define the room", "paragraphs": ["A baffle feature can mark a dining zone or draw attention along a room. Decide where you want that visual emphasis before choosing the number and direction of the elements.", "Bring samples or a clear finish reference when requesting pricing. Natural colour, grain, edge details and spacing all affect the result; the term “wood baffles” alone leaves too much open to interpretation."]}, {"heading": "Coordinate the feature with lights and services", "paragraphs": ["These construction photos show the baffles in relation to the surrounding overhead work. Light positions, ducts, sprinklers and maintenance access need to be considered alongside the feature layout.", "Ask who supplies the baffles, who provides the support details and what is included in installation. Any acoustic performance should come from the selected system’s documentation, not an assumption based on its appearance."]}, {"heading": "Create a useful restaurant-ceiling enquiry", "paragraphs": ["Share your location, approximate ceiling area, reflected ceiling plan, finish preference and intended work hours. If the restaurant is operating, mention access and protection requirements.", "Rambo’s photos record its installation contribution. The restaurant name, street address and general contractor were not supplied with this set, so the feature is presented without those additional project claims."]}], "faq": [{"q": "Who supplied these project photographs?", "a": "Mason McKenzie of Rambo Wall & Ceiling Limited supplied the photographs and project description."}, {"q": "How do I ask Rambo about similar work?", "a": "Call 778-773-2790 or email rambowallceiling@gmail.com with your location, drawings or photos, and the work you need."}], "gallery": [{"src": "/projects/matt-oct14/downtown-thai-restaurant-wood-baffle-ceiling-2.webp", "alt": "The baffle installation taking shape around overhead services.", "caption": "The baffle installation taking shape around overhead services. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited."}, {"src": "/projects/matt-oct14/downtown-thai-restaurant-wood-baffle-ceiling-3.webp", "alt": "Installation-stage view of the restaurant ceiling feature.", "caption": "Installation-stage view of the restaurant ceiling feature. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited."}]},"langley-tenant-improvement-steel-stud-framing":{"intro": "An open commercial unit becomes useful when the layout supports the people using it. These Rambo photographs, identified by Mason as a Langley tenant improvement, show steel stud partitions creating separate spaces beneath existing overhead services. It is the stage where your floor plan becomes tangible.", "sections": [{"heading": "Think about how you will use each room", "paragraphs": ["Before approving the layout, consider work areas, privacy, storage, door swings and movement through the space. A room that looks large enough on a plan may feel different once the framing is standing.", "Share your furniture and equipment requirements with the design team. Shelving, screens and wall-mounted items may need backing that is easier to coordinate while the cavities are still open."]}, {"heading": "Compare complete wall scopes", "paragraphs": ["A useful framing quote identifies wall heights, openings, backing and the wall assemblies shown in the drawings. Ask whether drywall, insulation and finishing are included or priced separately.", "The photographs show steel stud work, not a verified wall rating or a complete finished tenant improvement. Your approved documents determine the requirements for your own unit."]}, {"heading": "Keep the next stage moving", "paragraphs": ["Coordinate service installations and required inspections before boarding. Ask the GC and wall contractor how changes will be recorded and which areas can be released for the next trade.", "For a Langley quote, send Rambo your site address, current drawings, desired room uses and target schedule. Good starting information helps the team identify what needs to be included."]}], "faq": [{"q": "Who supplied these project photographs?", "a": "Mason McKenzie of Rambo Wall & Ceiling Limited supplied the photographs and project description."}, {"q": "How do I ask Rambo about similar work?", "a": "Call 778-773-2790 or email rambowallceiling@gmail.com with your location, drawings or photos, and the work you need."}], "gallery": [{"src": "/projects/matt-oct14/langley-tenant-improvement-steel-stud-framing-2.webp", "alt": "New wall framing before the next construction stage.", "caption": "New wall framing before the next construction stage. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited."}, {"src": "/projects/matt-oct14/langley-tenant-improvement-steel-stud-framing-3.webp", "alt": "A wider view of the steel stud partition work in Langley.", "caption": "A wider view of the steel stud partition work in Langley. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited."}]},"commercial-tbar-ceiling-installation":{"intro": "A suspended T-bar ceiling can give a commercial interior a consistent finish while allowing planned access above selected ceiling panels. Mason’s installation photographs show the grid being assembled in a business interior, before the ceiling is complete.", "sections": [{"heading": "Choose the ceiling as a system", "paragraphs": ["Tile size, grid appearance, border details and lighting affect how the room will look. Bring a reflected ceiling plan and the proposed tile specification when asking for a quote.", "A clean layout avoids awkward narrow cuts at edges and makes the pattern feel intentional. Discuss the visible perimeter as well as the main ceiling area."]}, {"heading": "Keep access and coordination in the plan", "paragraphs": ["Lights, air outlets and other ceiling components need agreed positions. Access needs should be reviewed before the grid layout is finalised, especially where equipment above the ceiling will need attention later.", "A suspended ceiling is not automatically a rated or acoustically suitable assembly. Ask the design team to identify any performance requirements and have the selected system checked against them."]}, {"heading": "What to send for pricing", "paragraphs": ["Provide the ceiling area, height, location, grid and tile selection, and whether work takes place in an occupied building. Mention removals, protection and disposal so the quote addresses the whole installation.", "The location and GC were not named in Mason’s T-bar email. The photos are featured as a commercial installation example without adding an unconfirmed city or project identity."]}], "faq": [{"q": "Who supplied these project photographs?", "a": "Mason McKenzie of Rambo Wall & Ceiling Limited supplied the photographs and project description."}, {"q": "How do I ask Rambo about similar work?", "a": "Call 778-773-2790 or email rambowallceiling@gmail.com with your location, drawings or photos, and the work you need."}], "gallery": [{"src": "/projects/matt-oct14/commercial-tbar-ceiling-installation-2.webp", "alt": "The wider interior while ceiling work is underway.", "caption": "The wider interior while ceiling work is underway. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited."}]},"curved-arch-steel-stud-framing":{"intro": "A curved opening gives an interior a softer, more distinctive shape. The final finish depends on the structure beneath it. Mason’s arch-framing photograph shows the curved metal work while it is still exposed, giving owners a useful look at the preparation behind a shaped interior feature.", "sections": [{"heading": "Agree on the shape first", "paragraphs": ["Bring dimensions, a drawing or a clear reference image to the discussion. The opening width, rise and relationship to the adjoining walls determine how an arch will feel in the room.", "Confirm the profile before boarding starts. Changing the curve after the receiving surfaces are installed can mean repeating work at several stages."]}, {"heading": "Include the finish in the conversation", "paragraphs": ["Ask how the curve will be boarded and how its edges will meet the adjacent surfaces. The framing, board selection and finishing approach need to suit the intended geometry.", "The photograph shows a construction detail rather than a complete assembly specification. It does not establish that the feature carries structural loads or has a particular rating."]}, {"heading": "Request a feature-specific quote", "paragraphs": ["Send Rambo the opening dimensions, site location, desired appearance and surrounding finishes. Include any drawing supplied by your designer.", "Mason identified this set as arch framing but did not supply a location or GC name. Those details are not added to the project description."]}], "faq": [{"q": "Who supplied these project photographs?", "a": "Mason McKenzie of Rambo Wall & Ceiling Limited supplied the photographs and project description."}, {"q": "How do I ask Rambo about similar work?", "a": "Call 778-773-2790 or email rambowallceiling@gmail.com with your location, drawings or photos, and the work you need."}], "gallery": []},"dp-world-suspended-ceiling-baffles":{"intro": "Repeating suspended elements can give a large interior a strong sense of rhythm. Mason identified this photo set as Rambo’s DP World baffle installation. The white linear elements sit below the overhead construction, with daylight and lighting helping define the finished appearance in the areas shown.", "sections": [{"heading": "Balance the pattern with the space", "paragraphs": ["Baffle direction and spacing affect what you see from each part of a room. Review the arrangement from entrances, work areas and glazing rather than looking only at the ceiling plan.", "The DP World photos show several viewpoints, making the relationship between the repeated elements and the wider interior easier to understand. Use similar viewpoints when discussing a ceiling proposal for your own premises."]}, {"heading": "Specify performance separately from appearance", "paragraphs": ["If sound control is a priority, ask for the selected product’s acoustic data and a project-specific design review. A photograph of baffles is not evidence of a particular acoustic result.", "The product model, acoustic test data and full contract scope were not included with this set. Rambo’s installation contribution and Mason’s project identification are the basis for this story."]}, {"heading": "Plan access before installation", "paragraphs": ["Coordinate lighting, services, suspension details and access needs while the layout can still be adjusted. Agree how the pattern will meet walls and other ceiling features.", "For a similar commercial ceiling, send Rambo your reflected ceiling plan, ceiling height, approximate area, selected system and site location. The team can review the installation requirements for your space."]}], "faq": [{"q": "Who supplied these project photographs?", "a": "Mason McKenzie of Rambo Wall & Ceiling Limited supplied the photographs and project description."}, {"q": "How do I ask Rambo about similar work?", "a": "Call 778-773-2790 or email rambowallceiling@gmail.com with your location, drawings or photos, and the work you need."}], "gallery": [{"src": "/projects/matt-oct14/dp-world-suspended-ceiling-baffles-2.webp", "alt": "A wider view of the baffle arrangement and surrounding space.", "caption": "A wider view of the baffle arrangement and surrounding space. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited."}, {"src": "/projects/matt-oct14/dp-world-suspended-ceiling-baffles-3.webp", "alt": "Baffle spacing around lighting and overhead services.", "caption": "Baffle spacing around lighting and overhead services. Photo: Mason McKenzie / Rambo Wall & Ceiling Limited."}]},
"club-champion-steel-stud-framing-drywall-surrey": {
  "intro": "Rambo Wall & Ceiling Limited carried out framing and drywall at Club Champion in Semiahmoo Shopping Centre, Surrey, under general contractor White Knight Construction Ltd. The photographs show the interior walls during construction.",
  "sections": [
    {
      "heading": "Compare the whole finishing package",
      "paragraphs": [
        "Rambo’s original estimate included drywall on both sides of the walls, wall insulation and Level 4 finishing. For your own project, ask whether the quote includes insulation, taping, finishing, opening details and preparation for painting.",
        "Lighting and paint choice affect the finish you may need. Show your contractor any areas with large windows, strong side lighting or decorative finishes so expectations are clear."
      ]
    },
    {
      "heading": "Prepare for your own renovation",
      "paragraphs": [
        "Send your site address, drawings or photos, the rooms involved and your preferred schedule. Mention access restrictions and whether the business will be open during construction.",
        "Kudos to general contractor White Knight Construction and Rambo for their contributions to the Club Champion project. Follow the project link for more construction photographs and Rambo’s account."
      ]
    }
  ],
  "faq": [
    {
      "q": "What should I include in a renovation enquiry?",
      "a": "Send your site address, drawings or photos, the changes you want and your preferred timeline. Mention any access restrictions or occupied areas."
    }
  ]
},
"regus-mission-drywall-project": {
  "intro": "New partitions help organise offices, meeting rooms and customer areas. These photos show Rambo’s drywall work during construction at the Regus project, 31999 Lougheed Highway in Mission, along with framing and taping views from the site.",
  "sections": [
    {
      "heading": "Pay attention to windows and doorways",
      "paragraphs": [
        "Drywall work includes more than the large flat walls. The window-detail photograph shows board fitted beside glazing, where neat edges and transitions matter to the finished appearance.",
        "When asking for a quote, include window returns, door openings and areas where new walls meet existing surfaces. Ask whether trims, repairs and preparation for painting are included so you can compare estimates fairly."
      ]
    },
    {
      "heading": "Choose the finish for your space",
      "paragraphs": [
        "Discuss your paint choice and lighting with your contractor. Large windows and strong side lighting can make surface imperfections more noticeable, so agree on the intended finish before work begins.",
        "Ask how boarding, taping and drying time will fit the schedule. The photos show construction stages, rather than a finished office; they are useful examples of the work that happens before decorating."
      ]
    },
    {
      "heading": "Tell us what you want to change",
      "paragraphs": [
        "For your enquiry, send the property location, a few photos or drawings, the rooms involved and your preferred timeline. Mention any occupied areas so access and disruption can be discussed before work is priced."
      ]
    }
  ],
  "faq": [
    {
      "q": "What should I include in a renovation enquiry?",
      "a": "Send your site address, drawings or photos, the changes you want and your preferred timeline. Mention any access restrictions or occupied areas."
    }
  ]
},
  "steel-stud-framing-condo-renovations-vancouver": {
    intro:
      "If you've cracked open a Vancouver condo in the last five years, you've probably noticed the wood is missing. Where renovators used to slap up 2x4s, the framing is now light-gauge galvanized steel — straight, dry, screwed instead of nailed, and stamped with the manufacturer's name. That shift didn't happen by accident. Strata bylaws, fire code, acoustic ratings, and the simple reality of moving material into a 28-storey tower have made steel stud framing the default for residential condo renovations across Vancouver and the Lower Mainland. This guide walks through why, how, and what to watch for when planning your renovation — and how Rambo Walls & Ceilings runs the framing-and-drywall scope on suite-level work from Yaletown to Brentwood.",
    sections: [
      {
        heading: "Why strata buildings prefer steel studs",
        paragraphs: [
          "Most concrete towers in Vancouver were built with non-combustible interior framing in the common areas, and many newer buildings extend that requirement into the suites. Steel studs are non-combustible by definition, which means a renovation that swaps wood walls for steel is one less conversation with the building's risk manager and one less fire-stopping headache at every penetration.",
          "Strata councils also care about water. Condos sit on top of each other, and a leak from a renovated suite can ruin twenty units below. Steel framing doesn't rot, doesn't grow mould, and doesn't swell when a dishwasher line lets go in 2031. For a strata that has to insure the building envelope, a steel-framed reno is a measurably lower-risk renovation than a wood-framed one.",
          "Finally, steel studs travel well. A bundle of 25-gauge 3-5/8\" studs fits in a service elevator and stacks against a hallway wall without a permit from the building manager. Plywood and dimensional lumber do not. On a tight Vancouver site with two-hour load-in windows, that logistics advantage alone is often the deciding factor.",
        ],
      },
      {
        heading: "Gauge, spacing, and what your drawings should actually say",
        paragraphs: [
          "Residential condo partitions are almost always non-load-bearing, so the framing is sized for stiffness and acoustics rather than structural load. The standard kit is 25-gauge 3-5/8\" studs at 16\" on centre with matching top and bottom track, fastened to concrete with powder-actuated pins or Tapcons depending on the building's no-shot policy.",
          "Where the spec gets interesting is the demising wall between suites and any wall that wraps a bathroom or bedroom. Those want 20-gauge studs, double-layer 5/8\" Type X drywall, and resilient channel or a staggered-stud assembly to hit STC 50+. A good set of drawings calls out the assembly by name — UL U419, CGC WP-3510, or an equivalent — instead of leaving it to the framer to guess.",
          "Ceiling drops, bulkheads, and soffits are where steel really shines. Hat channel, RC1, and cold-rolled channel let you build a perfectly flat ceiling under a concrete deck that's anything but flat. We routinely pull 3/4\" of waviness out of a slab using nothing but a laser and a couple of extra screws.",
        ],
      },
      {
        heading: "Acoustic and fire performance in the real world",
        paragraphs: [
          "Vancouver's building code requires STC 50 between dwelling units, but most owners experience STC 50 as \"I can hear my neighbour's TV.\" A renovation is the cheapest chance you'll ever get to upgrade. Adding a layer of 5/8\" Type X, packing the cavity with mineral wool instead of fiberglass, and decoupling one face with resilient channel will push a wall into the high 50s — the range where conversation becomes inaudible.",
          "Fire ratings are non-negotiable. Any wall that separates suites or wraps a corridor needs a one-hour rating, and the assembly only works if the penetrations are firestopped properly. Steel framing makes this easier because the framing itself doesn't burn — but a sloppy firestop around a copper line still fails inspection. We use UL-listed firestop systems and photograph every penetration before the drywall closes it in.",
        ],
      },
      {
        heading: "Drywall on top of steel — the finish is what gets seen",
        paragraphs: [
          "Framing is what holds the building up; drywall is what your client sees every day. We board steel-stud walls with 5/8\" for stiffness even where 1/2\" would meet code, because the difference in feel at a light switch is obvious. Screws are #6 fine-thread bugle-head, set just below the paper without breaking it.",
          "For taping we run paper tape on all flats and inside corners, and metal beads on outside corners and J-trims wherever drywall meets a different material. Three coats of mud is the minimum for a Level 4 finish; for feature walls under wall washers or in suites where the owner is colour-matching to a designer board, we'll go Level 5 with a full skim coat.",
        ],
        list: [
          "Steel-framed partitions screwed at 16\" o.c.",
          "Mineral wool batts in every cavity for STC and fire",
          "Double-layer 5/8\" Type X at demising walls",
          "Resilient channel or RSIC clips on bedrooms and media walls",
          "Level 4 finish standard; Level 5 on raking-light walls",
        ],
      },
      {
        heading: "Schedule, dust, and keeping the neighbours on your side",
        paragraphs: [
          "A typical 900-square-foot condo gut takes our crew four to six days to frame, board and tape — including bulkheads, ceiling drops, and any closet rebuilds. We run a HEPA negative-air machine on every reno, mask the corridor and the elevator landing, and clean the common areas every night before we leave.",
          "On the strata side, we file the renovation indemnity, provide insurance certificates, and walk the building manager through the schedule before day one. Most of the friction between owners and stratas during a renovation is communication, not the work itself. A framer who picks up the phone is worth their weight in galvanized steel.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need a permit for steel stud framing in a Vancouver condo?",
        a: "Any reno that moves a wall, changes a plumbing fixture, or alters an electrical circuit needs a City of Vancouver permit. Some buildings additionally require an engineer-stamped drawing for any wall that touches a slab or column. Rambo Walls handles the framing scope and coordinates with your designer or PM on the paperwork.",
      },
      {
        q: "Can you frame over an existing concrete slab without damaging it?",
        a: "Yes. We use a combination of Tapcons, mechanical anchors, and acoustic mat under the bottom track so the floor stays intact and the wall doesn't telegraph footstep noise from below. Powder-actuated fasteners are used only in buildings that allow them.",
      },
      {
        q: "How thick is a typical steel-stud condo wall?",
        a: "Interior partitions are usually 4-5/8\" finished (3-5/8\" stud plus 1/2\" drywall each side). Plumbing walls bump to 6-5/8\" with a 6\" stud. Demising walls between suites are typically 8-10\" with a double-stud assembly and double-layer board.",
      },
      {
        q: "Will steel framing affect my Wi-Fi or cellphone signal?",
        a: "Marginally, in the same way wood lath plus plaster would. Modern routers and 5G repeaters handle a steel-framed suite without issue. We run conduit for hardwired ethernet during framing if you want guaranteed signal in every room.",
      },
    ],
  },

  "custom-homes-drywall-boarding-taping-finishing": {
    intro:
      "On a custom home, the drywall doesn't get its own line item in the marketing brochure — and that's exactly the point. Drywall is the surface every other trade gets judged against. Paint either lays flat or it doesn't. Lights either wash a wall evenly or they spotlight every flaw. Casework either butts cleanly into a return or it shows a 1/16\" gap. Get the boarding, taping and finishing right and the rest of the home reads as expensive. Get it wrong and a million-dollar house looks like a flip. This is a field guide to how Rambo Walls & Ceilings handles drywall on custom homes across Vancouver and the Lower Mainland, from boarding the rough frame to a true Level 5 finish under raking morning light.",
    sections: [
      {
        heading: "Start before the boards arrive: framing prep",
        paragraphs: [
          "The best drywall finish in the world cannot save a framing job that wasn't strung. We walk every custom home before we order board — checking the wall planes with a 6-foot level, sighting ceiling joists for sag, and flagging any stud crowned more than 1/4\". Crooked studs get planed, twisted ones get sistered, and any junction where two materials meet (wood to steel, beam to stud) gets a hat channel to float the transition.",
          "Backing is the other invisible-but-critical step. Every TV mount, every grab bar location, every floating-vanity bracket, every curtain rod and every art-light gets a piece of 2x10 fly-blocking installed before the rock goes up. We mark each backing on the framing in red Sharpie and shoot a photo to the homeowner — six months later when they want to hang a 90-pound mirror, the photo tells them exactly where to drill.",
        ],
      },
      {
        heading: "Boarding strategy — orientation, fasteners, and edges",
        paragraphs: [
          "On ceilings we run 5/8\" Type X horizontally across the joists in the longest practical sheets, screws every 12\" in the field and 8\" at the edges. On walls we go horizontal as well, with the factory edge tight to the ceiling and the cut edge to the floor. Horizontal boarding cuts the linear footage of butt joints — and butt joints are where finishes fail.",
          "Where we have to butt, we use a butt-board (a strip of OSB recessed behind the joint) so the two pieces of board can pull together into a slight valley. That valley fills with mud and disappears. A butt joint on a flush surface, mudded flat, will telegraph forever.",
          "Around windows we run the board past the opening and cut after, never picture-frame the rough opening. That single habit eliminates the cracks that radiate from window corners six months after the heat is turned on for the first winter.",
        ],
      },
      {
        heading: "Taping and mudding to Level 4 — the standard for paint",
        paragraphs: [
          "Level 4 is the industry baseline for any wall that's going to be painted in a flat or eggshell sheen under normal lighting. It means three coats of compound on flats and bevels, two coats on fasteners, paper tape embedded in the first coat, and the whole thing sanded to a uniform surface.",
          "Our taping rhythm on a custom home runs like this: day one, paper-tape every joint and fill the screw heads with a quick first coat. Day two, a wider second coat with a 10\" knife, feathered out 8\" past the joint. Day three, a final skim with a 12\" knife and a final pass on the screws. We let each coat dry overnight before sanding — never the same day — to keep the mud from rolling.",
          "Outside corners get steel bead on anything below shoulder height, paper-faced bead on cathedral ceilings and any corner that needs to look like a knife edge. Where the homeowner has selected a square archway with no casing, we run an L-bead for a hard, paintable terminator.",
        ],
      },
      {
        heading: "Level 5 — when raking light is the test",
        paragraphs: [
          "A Level 5 finish is a full skim coat over the entire wall, sanded to a porcelain surface, primed with a high-build drywall primer. We don't do Level 5 on every wall — it would double the price of the drywall scope on a 6,000-square-foot home — but we always do it on the walls that earn it: the entry hallway, the great-room walls under floor-to-ceiling glass, any wall washed by integrated cove lighting, and any wall that's painted a dark or high-gloss colour.",
          "The reason is simple: raking light (light striking a wall at a low angle) magnifies every imperfection. A Level 4 wall under raking light shows tape lines, butt joints, and screw dimples. A Level 5 wall reads as a single, continuous plane.",
          "We use an airless sprayer with a fine tip to lay the skim coat, then back-roll with a 1/4\" nap before it sets. After it dries, two passes with a 220-grit pole sander and a vacuum-attached drywall sander leaves a surface a designer will run their hand across and not ask a question.",
        ],
        list: [
          "Walls under wall washers — Level 5",
          "Walls beside or below floor-to-ceiling glass — Level 5",
          "Walls painted in dark or high-gloss colours — Level 5",
          "Standard bedroom walls in flat or eggshell — Level 4",
          "Closet interiors and mechanical rooms — Level 3 with hot mud",
        ],
      },
      {
        heading: "Sanding, cleanup, and the handoff to paint",
        paragraphs: [
          "Dust is the lasting impression a drywall crew leaves on a custom home. We sand exclusively with vacuum-attached pole sanders and HEPA shop vacs, then double-pass the whole site with a damp microfiber before paint touches the walls. Any cabinetry, glazing, or hardwood that's already installed gets fully draped and taped — drywall dust on raw oak is a stain we don't make the painters fix.",
          "Before we leave we walk the home with the painter and the GC, light each wall with a 500-watt LED handheld at a 15-degree angle, and mark any defect with painters tape. Every flag gets touched up and re-sanded the next morning. The painter primes a perfect surface; the homeowner moves into a house that looks the way the renderings looked.",
        ],
      },
    ],
    faq: [
      {
        q: "What's the difference between Level 4 and Level 5 drywall?",
        a: "Level 4 is three coats of compound on joints, two on screws, sanded smooth — standard for most painted walls. Level 5 adds a full skim coat over the entire surface, eliminating the texture difference between mudded areas and bare paper. Level 5 is required for walls under raking light, high-gloss paint, or large unbroken planes.",
      },
      {
        q: "Should I use 1/2\" or 5/8\" drywall in a custom home?",
        a: "We board ceilings in 5/8\" Type X for sag resistance and fire performance, and walls in 5/8\" Type X as standard. The extra stiffness at light switches and corners is noticeable, and the cost difference over the whole house is a few hundred dollars.",
      },
      {
        q: "How long does drywall take on a 5,000-square-foot custom home?",
        a: "Roughly 3-4 weeks for boarding and a Level 4 finish, with another 5-7 days added if any walls require Level 5. We typically board for a week, tape for two, then sand and walk for defects in the final week.",
      },
      {
        q: "Do you handle abuse-resistant drywall for mudrooms and hallways?",
        a: "Yes. We use AR-rated board (Gold Bond XP or USG Sheetrock Mold Tough AR) in mudrooms, pantries, kid hallways and behind any door that swings hard. The cost premium is small and it eliminates the dings that show up in year two.",
      },
    ],
  },

  "tbar-ceilings-residential-commercial-vancouver": {
    intro:
      "Walk into almost any office, school, clinic, retail unit or finished basement in the Lower Mainland and look up. Odds are you're looking at a T-bar ceiling — a suspended grid of light metal sections holding lay-in tiles a few inches below the structural deck. T-bar gets dismissed as utilitarian, but in 2026 it's the most versatile, serviceable, acoustically effective ceiling system available, with tile and grid options that look as good as a plaster bulkhead at a fraction of the cost. This guide explains how T-bar ceilings actually go in, what to spec for residential basements versus commercial offices, restaurants and retail, and how Rambo Walls & Ceilings installs them across Vancouver, Burnaby, Surrey and the rest of the Lower Mainland.",
    sections: [
      {
        heading: "What a T-bar ceiling actually is",
        paragraphs: [
          "A T-bar ceiling, properly called a suspended acoustical ceiling, is built from four components: main tees, cross tees, perimeter wall angle, and lay-in tiles. The main tees run the long direction of the room, suspended from the structural deck by 12-gauge hanger wire on a 4-foot grid. Cross tees clip into the mains at 2-foot or 4-foot intervals, forming either a 2'×2' or 2'×4' grid pattern. The tiles drop in from above. The whole assembly is a fully demountable ceiling that you can take apart with a screwdriver to access anything above.",
          "That demountability is the whole point. Every duct, sprinkler line, fire damper, low-voltage cable tray, and lighting whip lives in the ceiling plenum, and every one of them needs to be reachable. Drywall ceilings look great until the day the fire marshal asks you to access a damper that's behind 600 square feet of taped and painted board.",
        ],
      },
      {
        heading: "Grid systems — 15/16\", 9/16\", and what to ask for",
        paragraphs: [
          "The standard grid in North America is the 15/16\" exposed tee — wider, heavier, and the cheapest to install. It's the right call for warehouses, mechanical rooms, back-of-house in retail, and any space where the ceiling is functional rather than featured.",
          "For offices, classrooms, restaurants and lobbies we usually upgrade to a 9/16\" narrow-profile grid. The thinner sightline makes the ceiling read as planes of tile separated by a fine line, instead of a heavy grid. Combined with a tegular (stepped-edge) tile, the tile drops below the grid by 1/4\" and the lines almost disappear from a typical viewing angle.",
          "For high-end commercial work — restaurant dining rooms, executive suites, gallery spaces — we install a fully concealed system or a knife-edge tegular grid that reads as a flush plaster ceiling but still pops apart for service. The premium over standard 9/16\" is real, but so is the visual upgrade.",
        ],
      },
      {
        heading: "Tile choices — acoustics, NRC, and tile aesthetics",
        paragraphs: [
          "Tiles do most of the visible and acoustic work. Mineral fiber tiles are the workhorse — affordable, good NRC (noise reduction coefficient) ratings, and available in dozens of textures from fissured to fine-sand to smooth-finish. For most offices we spec a smooth-finish mineral fiber tile with an NRC of 0.70 or higher; that one number tells you the tile absorbs 70% of the sound that hits it, which is the difference between a buzzy open office and a calm one.",
          "Fiberglass tiles step up the acoustics, especially at lower frequencies, and they look cleaner up close. They're standard in conference rooms and any private office where speech privacy matters.",
          "For restaurants and retail we'll specify metal pan tiles, wood-veneer tiles, or acoustic baffles in a partial-coverage layout. The goal in those spaces is usually a high-design ceiling that still tames the noise enough that a couple at the next table can hear each other.",
          "For residential basements, a smooth-finish mineral fiber tile in a 9/16\" white grid gives a clean modern look that beats drywall on cost, on noise control, and on plumbing serviceability. Owners who insist on drywall in a basement usually call us back two years later when they need to cut it open to fix a leak.",
        ],
      },
      {
        heading: "Lighting, sprinklers, and the trades above the grid",
        paragraphs: [
          "Recessed LED panels designed for T-bar (typically 2'×2' or 2'×4' edge-lit) drop into the grid like a tile. They're the cleanest, most efficient lighting choice for a suspended ceiling and they let you change the colour temperature or output years later without re-trimming anything.",
          "Sprinkler heads need to land cleanly in the tile. Either centred in the tile or on a quartered grid; never within 4\" of a tile edge. We coordinate the sprinkler layout with the grid before any tile gets cut. Re-coring a tile because somebody dropped a head in the wrong place is the most avoidable callback in the business.",
          "Air diffusers and return grilles come in tile-format sizes too. The trick is making sure the mechanical contractor and the ceiling contractor are looking at the same reflected ceiling plan — which sounds obvious and is the number one source of friction on a fast-track tenant improvement.",
        ],
        list: [
          "Residential basements: 9/16\" grid, smooth mineral fiber tile",
          "Open offices: 9/16\" grid, NRC 0.70+ fissured or smooth tile",
          "Conference rooms: fiberglass tile for speech privacy",
          "Restaurants: metal pan, wood-veneer, or baffle accents",
          "Warehouses & back-of-house: 15/16\" grid, scrubbable tile",
        ],
      },
      {
        heading: "Installation, code, and what a good crew does differently",
        paragraphs: [
          "A T-bar ceiling that gets installed level and stays level comes down to discipline at three points. First, the wall angle is laid out with a laser and shot into the studs, not eyeballed off the floor. Second, the main tees are hung off a level string line, with hanger wires plumb and tied with three full turns, not two. Third, the perimeter cuts are made with a sharp shears and a back-bevel so the tile drops in without binding.",
          "Seismic code in BC requires bracing every 12 feet in each direction for ceilings above a certain size, plus a 2\" perimeter clearance on two adjacent walls so the grid can move during an earthquake without ripping itself apart. We brace every commercial install to current ASCE 7 and BCBC requirements, which is invisible work that becomes very visible the first time the room shakes.",
        ],
      },
    ],
    faq: [
      {
        q: "Can T-bar ceilings be used in a residential home?",
        a: "Yes — and they're an excellent choice for basements, rec rooms, home gyms and home theaters. The serviceability, acoustic performance, and ease of integrating lighting make T-bar a smarter choice than drywall in any room sitting under plumbing or mechanical.",
      },
      {
        q: "How much ceiling height do I lose to a T-bar?",
        a: "Minimum 4\" below the lowest obstruction (duct, beam, sprinkler line). In a typical Vancouver basement we can usually hold the finished ceiling at 7'-6\" or better. We laser the deck before quoting so the height is locked in before any work starts.",
      },
      {
        q: "Are T-bar ceilings fire-rated?",
        a: "Yes, when installed as a tested assembly. Specific tile-and-grid combinations carry one-hour and two-hour ratings, which we use for corridor ceilings, demising-wall continuations, and any commercial application where the rated assembly is required by code.",
      },
      {
        q: "How fast can you install a typical office T-bar?",
        a: "A 5,000-square-foot office takes our crew about a week from layout to final tile, assuming the mechanical and electrical above the ceiling are sequenced and ready. We hand the ceiling off vacuumed, with a punch-list walk and any tile damage flagged for replacement.",
      },
    ],
  },

  "tenant-improvements-contractor-vancouver": {
    intro:
      "A Vancouver tenant improvement — a TI in the trade — is the build-out a commercial tenant does inside leased space to turn a base-building shell into an office, clinic, retail store, restaurant or showroom. TIs run on tight schedules because the tenant is usually paying rent on a space they can't occupy yet, and they run on tight budgets because TI allowances rarely cover everything a tenant actually wants. The walls, ceilings and framing scope sits in the critical path of every TI: nothing else finishes until the partitions are framed, the ceiling grid is up, and the drywall is taped and sanded. This guide explains how Rambo Walls & Ceilings runs the TI scope in Vancouver — permits, base-building coordination, demising walls, ceilings, and a turnover that keeps both the landlord and the tenant happy.",
    sections: [
      {
        heading: "What a tenant improvements contractor actually does",
        paragraphs: [
          "A TI contractor is the trades sub on the inside of a base-building lease. The landlord's base building provides a structural shell, demising walls between units, a serviced washroom (sometimes), a sprinkler grid, a main electrical service, and a rough HVAC distribution. Everything else — partitions, ceilings, finishes, lighting, casework, plumbing connections, low-voltage — is the tenant's responsibility, executed under their lease and (in most cases) their permit.",
          "Rambo Walls owns the walls-and-ceilings portion of that scope. We frame the partitions, hang the doors in our walls, install the suspended ceiling grid, board the bulkheads, tape to Level 4 or Level 5, and coordinate the holes for diffusers, sprinklers, lighting and security. We work directly under a GC or, on smaller TIs, as the lead trade reporting straight to the tenant or designer.",
        ],
      },
      {
        heading: "Permits, landlord approvals, and base-building rules",
        paragraphs: [
          "Every Vancouver TI needs a building permit. The drawings get reviewed by the City of Vancouver and by the building's landlord — usually their property manager and their building engineer of record. The landlord review almost always flags something the City review doesn't: a wall location that conflicts with future suite reconfiguration, a sprinkler relocation that triggers a hydraulic recalc, a partition that closes off an existing exit corridor.",
          "We've worked in enough buildings — from the Bentall complex downtown to industrial parks in Annacis Island — that we know what each landlord cares about. Some are obsessive about floor loading. Some won't let you penetrate a slab without an x-ray. Some require a building-engineer sign-off on every steel-stud connection to a column. Knowing those rules before you frame is the difference between a smooth job and a re-do.",
        ],
      },
      {
        heading: "Demising walls, partitions, and acoustic separations",
        paragraphs: [
          "Demising walls between leased suites are usually provided by the landlord — but \"provided\" often means a single layer of board on each side of unfinished framing. For an office tenant who wants speech privacy from the neighbour, we upgrade the demising wall by adding a layer of 5/8\" Type X plus mineral wool and (where the ceiling height allows) extending the wall slab-to-slab through the ceiling plenum.",
          "Interior partitions are spec'd by function. Open-office furniture systems need only a low partition with backing for a millwork ledge. Private offices need full-height walls with mineral wool insulation and an STC 45-50 assembly. Conference rooms get the same plus a sealed plenum return. Sensitive areas — HR offices, executive suites, medical exam rooms — get a fully insulated, double-board, sealed assembly that hits STC 55+.",
          "We routinely run partitions in 3-5/8\" 25-gauge steel for tenant office work, bumping to 20-gauge for any wall over 12 feet tall or any wall carrying heavy millwork. Bottom track is shot to the slab through acoustic tape; top track lands in a Fast-Top slip connector when the wall goes deck-to-deck so the structure can deflect without cracking the drywall.",
        ],
      },
      {
        heading: "Ceilings on a tenant improvement",
        paragraphs: [
          "Most TIs run a 2'×2' or 2'×4' T-bar ceiling on a 9/16\" narrow grid because it integrates cleanly with LED panel lighting, allows quick access to ductwork and sprinklers, and finishes faster than any alternative. Where the designer wants a featured ceiling — exposed in lobbies, drywall bulkheads over reception, wood slats over a conference table — we frame those out of light-gauge steel and finish them to Level 4 or Level 5 depending on the lighting.",
          "Sprinkler relocation is the single biggest schedule risk on a TI ceiling scope. The base-building sprinkler grid was designed for the empty shell; the moment you put partitions in, half the heads are in the wrong place. We coordinate the sprinkler shop early — usually before framing — so the relocations are drawn, permitted, and scheduled into the same week as the grid install.",
        ],
        list: [
          "Frame partitions, board both sides, tape to Level 4",
          "Hang doors and HM frames in our walls",
          "Install suspended ceiling grid and tile",
          "Frame drywall ceilings, bulkheads and feature walls",
          "Coordinate openings for HVAC, sprinkler, lighting and security",
          "Final clean and punch-walk with the GC and designer",
        ],
      },
      {
        heading: "Schedule, turnover, and keeping the landlord happy",
        paragraphs: [
          "A typical 5,000-square-foot office TI in Vancouver runs 8-10 weeks from demolition to keys. The walls-and-ceilings scope occupies weeks two through six, and we live in the critical path the entire time. We staff the job with a foreman who's on site every day, a crew that doesn't change, and a project coordinator who attends every weekly site meeting.",
          "Turnover is where landlords either love or hate a TI contractor. We hand back common-area protection in better condition than we found it, vacuum the corridor on the elevator floor every night, and complete a punch-list walk with the GC before we demobilize. The strata or property manager gets a closeout package with photos of every fire-stopped penetration, every backing location and every concealed condition. That package is what gets us invited back to do the next TI in the same building.",
        ],
      },
    ],
    faq: [
      {
        q: "What's typically included in a Vancouver tenant improvement allowance?",
        a: "A TI allowance is a per-square-foot dollar amount the landlord credits to the tenant to fund the build-out. It usually covers partitions, ceilings, doors and basic finishes. It rarely covers branded interiors, premium millwork or technology infrastructure — those are paid by the tenant directly.",
      },
      {
        q: "Do I need to use the landlord's preferred contractor?",
        a: "Some Vancouver buildings have a contractor approval list, but most allow open bidding as long as the contractor carries the required insurance, WCB clearance, and base-building familiarity. Rambo Walls is set up to work in any commercial building in the Lower Mainland.",
      },
      {
        q: "Can you work after hours to keep occupied businesses operating?",
        a: "Yes. On occupied-suite renovations, occupied retail, and any TI where the tenant next door can't tolerate daytime noise, we run evening and weekend crews. We coordinate elevator bookings and security access with the property manager in advance.",
      },
      {
        q: "How early should I bring in a walls-and-ceilings contractor on a TI?",
        a: "As early as the floor plan is sketched. The framing, ceiling height, and acoustic strategy all influence the design — and the trades that sit above the ceiling all influence the framing. Pricing during design development saves money and saves weeks during construction.",
      },
    ],
  },
};

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getBlogContent(slug: string): BlogContent | undefined {
  return BLOG_CONTENT[slug];
}

export function getRelatedPosts(slug: string): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);
}

// Helper: re-export ReactNode to satisfy unused-import linters if extended later
export type _NodeT = ReactNode;
