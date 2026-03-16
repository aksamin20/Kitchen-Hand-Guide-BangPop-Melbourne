export type ShiftType = 'all' | 'morning' | 'evening' | 'closing';
export type PriorityType = 'do-first' | 'important' | 'if-free' | 'before-finish';

export interface BilingualText {
  th: string;
  en: string;
}

export interface TaskItem {
  id: string;
  text: BilingualText;
  priority?: PriorityType;
  shift?: ShiftType[];
}

export interface Section {
  id: string;
  title: BilingualText;
  icon?: string;
  intro?: BilingualText;
  items?: TaskItem[];
  subsections?: {
    title: BilingualText;
    items: TaskItem[];
  }[];
  note?: BilingualText;
}

export const appContent = {
  title: {
    th: "คู่มือพนักงานล้างจาน (Kitchen Hand)",
    en: "Kitchen Hand Training Guide"
  },
  subtitle: {
    th: "BangPop Melbourne",
    en: "BangPop Melbourne"
  },
  intro: {
    th: "คู่มือนี้จัดทำขึ้นเพื่อช่วยให้พนักงานใหม่เข้าใจหน้าที่หลักของ Kitchen Hand และสามารถทำงานได้อย่างถูกต้อง เป็นระบบ และช่วยให้ครัวทำงานได้ลื่นที่สุด\n\nKitchen Hand ไม่ได้มีหน้าที่แค่ล้างจาน แต่มีหน้าที่ช่วยให้ครัวสะอาด พร้อมใช้งาน และช่วยลดภาระของเชฟและทีมครัว",
    en: "This guide is created to help new staff understand the core duties of a Kitchen Hand, work systematically, and keep the kitchen running smoothly.\n\nA Kitchen Hand doesn't just wash dishes; they keep the kitchen clean, ready to use, and reduce the workload for chefs and the kitchen team."
  },
  sections: [
    {
      id: "quick-start",
      title: { th: "🚀 1-Minute Quick Start (สำหรับพนักงานใหม่)", en: "🚀 1-Minute Quick Start (For New Staff)" },
      icon: "zap",
      intro: {
        th: "เพิ่งเริ่มงานวันแรก? จำแค่ 4 ข้อนี้ให้ขึ้นใจ!",
        en: "First day on the job? Just remember these 4 rules!"
      },
      items: [
        { id: "qs-1", text: { th: "ล้างจานผัดและจานขาวก่อนเสมอ (เชฟและหน้าบ้านต้องใช้ตลอด)", en: "Always wash stir-fry pans and white plates first (Chefs and FOH need them constantly)." }, priority: "do-first", shift: ["all"] },
        { id: "qs-2", text: { th: "ฉีดเศษอาหารและซอสออกก่อนเข้าเครื่อง (ถ้าน้ำในเครื่องสกปรก จานจะไม่สะอาด)", en: "Spray off food scraps and sauce before loading the machine (Dirty water = dirty plates)." }, priority: "important", shift: ["all"] },
        { id: "qs-3", text: { th: "อย่าปล่อยให้รถเข็นเต็ม ถ้าเห็นของชิ้นใหญ่ให้รีบล้างเพื่อเคลียร์พื้นที่", en: "Don't let trolleys overflow. Wash large items quickly to clear space." }, priority: "important", shift: ["all"] },
        { id: "qs-4", text: { th: "ถ้าว่าง ให้เช็ดโต๊ะ เติมของ หรือถามเชฟว่ามีอะไรให้ช่วยไหม", en: "If free, wipe tables, restock, or ask chefs if they need help." }, priority: "if-free", shift: ["all"] }
      ]
    },
    {
      id: "main-duties",
      title: { th: "1. หน้าที่หลักของ Kitchen Hand", en: "1. Main Duties" },
      icon: "clipboard-list",
      items: [
        { id: "md-1", text: { th: "ล้างจาน อุปกรณ์ และภาชนะต่าง ๆ ให้สะอาดและพร้อมใช้งาน", en: "Wash dishes, equipment, and containers cleanly and make them ready to use." }, shift: ["all"] },
        { id: "md-2", text: { th: "ดูแลพื้นที่ล้างจานให้สะอาดและเป็นระเบียบตลอดเวลา", en: "Keep the dishwashing area clean and organized at all times." }, shift: ["all"] },
        { id: "md-3", text: { th: "ช่วยเตรียมของพื้นฐานตามที่ได้รับมอบหมาย", en: "Help prepare basic ingredients as assigned." }, shift: ["all"] },
        { id: "md-4", text: { th: "เติมของใช้ที่จำเป็นตาม station", en: "Restock necessary supplies at each station." }, shift: ["all"] },
        { id: "md-5", text: { th: "เปลี่ยนถุงขยะและนำขยะไปทิ้ง", en: "Change bin liners and take out the rubbish." }, shift: ["all"] },
        { id: "md-6", text: { th: "ช่วยงานเชฟและทีมครัวตามความเหมาะสม", en: "Assist chefs and the kitchen team as appropriate." }, shift: ["all"] }
      ]
    },
    {
      id: "key-principles",
      title: { th: "2. หลักการทำงานสำคัญ", en: "2. Key Working Principles" },
      icon: "star",
      items: [
        { id: "kp-1", text: { th: "ล้างให้เร็วและต่อเนื่อง อย่าปล่อยให้งานกอง", en: "Wash quickly and continuously. Don't let items pile up." }, priority: "important", shift: ["all"] },
        { id: "kp-2", text: { th: "ล้างของที่ต้องใช้ต่อก่อน", en: "Wash items that are needed next first." }, priority: "do-first", shift: ["all"] },
        { id: "kp-3", text: { th: "รักษาความสะอาดระหว่างทำงาน ไม่ใช่รอเก็บตอนท้ายอย่างเดียว", en: "Keep the area clean while working, don't just wait to clean at the end." }, shift: ["all"] },
        { id: "kp-4", text: { th: "ถ้าไม่แน่ใจว่าควรทำอะไรก่อน ให้ถามเชฟหรือ senior staff ทันที", en: "If unsure what to do first, ask a chef or senior staff immediately." }, priority: "important", shift: ["all"] },
        { id: "kp-5", text: { th: "ถ้าเห็นว่าของใกล้หมด ขยะใกล้เต็ม หรือพื้นที่เริ่มรก ให้จัดการทันที", en: "If supplies are low, bins are full, or the area is messy, handle it immediately." }, shift: ["all"] },
        { id: "kp-6", text: { th: "เมื่อคุมงานล้างได้แล้ว ให้ใช้เวลาว่างไปช่วยงานอื่นในครัว", en: "Once washing is under control, use free time to help with other kitchen tasks." }, priority: "if-free", shift: ["all"] }
      ]
    },
    {
      id: "washing-priorities",
      title: { th: "3. ลำดับความสำคัญในการล้าง", en: "3. Washing Priorities" },
      icon: "list-ordered",
      subsections: [
        {
          title: { th: "ล้างก่อน (Do First)", en: "Wash First (Do First)" },
          items: [
            { id: "wp-u-1", text: { th: "จานผัด", en: "Stir-fry plates" }, priority: "do-first", shift: ["all"] },
            { id: "wp-u-2", text: { th: "จานขาวของหน้าบ้าน", en: "White plates for Front of House" }, priority: "do-first", shift: ["all"] },
            { id: "wp-u-3", text: { th: "ของที่ใช้งานบ่อย", en: "Frequently used items" }, priority: "do-first", shift: ["all"] },
            { id: "wp-u-4", text: { th: "ของที่เชฟหรือหน้าบ้านต้องใช้ต่อทันที", en: "Items chefs or Front of House need immediately" }, priority: "do-first", shift: ["all"] }
          ]
        },
        {
          title: { th: "ล้างสลับเมื่อมีเวลา (If Free)", en: "Wash When Free (If Free)" },
          items: [
            { id: "wp-r-1", text: { th: "ช้อน", en: "Spoons/Cutlery" }, priority: "if-free", shift: ["all"] },
            { id: "wp-r-2", text: { th: "อุปกรณ์ขนาดเล็ก", en: "Small equipment" }, priority: "if-free", shift: ["all"] }
          ]
        },
        {
          title: { th: "ของชิ้นใหญ่ (Large Items)", en: "Large Items" },
          items: [
            { id: "wp-l-1", text: { th: "ถาด", en: "Trays" }, shift: ["all"] },
            { id: "wp-l-2", text: { th: "อุปกรณ์ชิ้นใหญ่", en: "Large equipment" }, shift: ["all"] },
            { id: "wp-l-3", text: { th: "ของที่อยู่ด้านล่าง", en: "Items at the bottom" }, shift: ["all"] },
            { id: "wp-l-4", text: { th: "ของที่กินพื้นที่และทำให้รถเข็นเต็ม", en: "Items taking up space and filling the trolley" }, priority: "important", shift: ["all"] }
          ]
        }
      ],
      note: {
        th: "หมายเหตุ: ของชิ้นใหญ่ควรถูกล้างเร็ว เพื่อให้พื้นที่ทำงานไม่แคบและไม่เกิดการสะสมของงาน",
        en: "Note: Large items should be washed quickly so the workspace doesn't get cramped and work doesn't pile up."
      }
    },
    {
      id: "morning-shift",
      title: { th: "4. Morning Shift Duties", en: "4. Morning Shift Duties" },
      icon: "sun",
      subsections: [
        {
          title: { th: "เริ่มงาน (Start of Shift)", en: "Start of Shift" },
          items: [
            { id: "ms-s-1", text: { th: "เปิดเครื่องล้างจานให้พร้อมใช้งาน", en: "Turn on the dishwasher and get it ready." }, priority: "do-first", shift: ["morning"] },
            { id: "ms-s-2", text: { th: "หากมาเป็นคนแรก ให้ช่วยขนของออเดอร์ไปอีกฝั่งตามที่กำหนด", en: "If you are the first to arrive, help move order deliveries to the designated side." }, shift: ["morning"] },
            { id: "ms-s-3", text: { th: "หุงข้าวทั้งสองหม้อ", en: "Cook rice in both pots." }, priority: "important", shift: ["morning"] },
            { id: "ms-s-4", text: { th: "หากข้าวสุกแล้วและมีเวลา ให้หุงเพิ่มอีก 1 หม้อสำหรับช่วงที่ร้านยุ่ง", en: "If rice is cooked and you have time, cook 1 more pot for the busy period." }, shift: ["morning"] },
            { id: "ms-s-5", text: { th: "นำรถขยะไปทิ้งตามจุดที่กำหนด และนำรถกลับมาให้ครบ", en: "Take rubbish trolleys to the designated drop-off and bring them all back." }, shift: ["morning"] },
            { id: "ms-s-6", text: { th: "เตรียมรถเข็นอีก 1 คันไว้ในห้องกลาง", en: "Prepare 1 extra trolley in the middle room." }, shift: ["morning"] },
            { id: "ms-s-7", text: { th: "เตรียมอุปกรณ์ล้างและพื้นที่ทำงานให้พร้อม", en: "Prepare washing equipment and workspace." }, shift: ["morning"] }
          ]
        },
        {
          title: { th: "ช่วยเตรียมของ (Prep Help)", en: "Prep Help" },
          items: [
            { id: "ms-p-1", text: { th: "Basil", en: "Basil" }, shift: ["morning"] },
            { id: "ms-p-2", text: { th: "Mint", en: "Mint" }, shift: ["morning"] },
            { id: "ms-p-3", text: { th: "Papaya", en: "Papaya" }, shift: ["morning"] },
            { id: "ms-p-4", text: { th: "Lemon", en: "Lemon" }, shift: ["morning"] },
            { id: "ms-p-5", text: { th: "Onion", en: "Onion" }, shift: ["morning"] }
          ]
        },
        {
          title: { th: "การล้างช่วงเช้า (Morning Washing)", en: "Morning Washing" },
          items: [
            { id: "ms-w-1", text: { th: "เริ่มจากล้างของชิ้นใหญ่หรือของที่อยู่ด้านล่างก่อน เพื่อเพิ่มพื้นที่ใช้งาน", en: "Start with large items or items at the bottom to free up space." }, shift: ["morning"] },
            { id: "ms-w-2", text: { th: "ล้างคราบซอสและเศษอาหารออกก่อนเข้าเครื่องทุกครั้ง", en: "Rinse off sauce and food scraps before putting items in the machine." }, priority: "important", shift: ["morning"] },
            { id: "ms-w-3", text: { th: "อย่าปล่อยให้น้ำในเครื่องสกปรกจนทำให้จานออกมาไม่สะอาด", en: "Don't let the machine water get so dirty that dishes come out unclean." }, shift: ["morning"] },
            { id: "ms-w-4", text: { th: "ให้ความสำคัญกับของที่ใช้งานบ่อยก่อน", en: "Prioritize frequently used items." }, shift: ["morning"] },
            { id: "ms-w-5", text: { th: "ควรเหลือชุดจานสำคัญไว้อย่างน้อย 1 ชุด เพื่อให้หน้าบ้านใช้งานต่อได้", en: "Always leave at least 1 set of important plates ready for Front of House." }, priority: "important", shift: ["morning"] },
            { id: "ms-w-6", text: { th: "เมื่อจานเริ่มน้อยลง ให้สลับไปล้างช้อนหรืออุปกรณ์ขนาดเล็ก", en: "When plates are low, switch to washing cutlery or small equipment." }, shift: ["morning"] }
          ]
        },
        {
          title: { th: "เมื่อมีเวลาว่าง (When Free)", en: "When Free" },
          items: [
            { id: "ms-f-1", text: { th: "เติมกล่อง take away", en: "Restock takeaway boxes." }, priority: "if-free", shift: ["morning"] },
            { id: "ms-f-2", text: { th: "เติมถุงมือ", en: "Restock gloves." }, priority: "if-free", shift: ["morning"] },
            { id: "ms-f-3", text: { th: "เติมกระดาษทิชชู่", en: "Restock paper towels." }, priority: "if-free", shift: ["morning"] },
            { id: "ms-f-4", text: { th: "ล้างกล่อง 1000 ml หรือฝาที่ค้างตาม station", en: "Wash 1000ml containers or lids left at stations." }, priority: "if-free", shift: ["morning"] },
            { id: "ms-f-5", text: { th: "เปลี่ยนถุงขยะตาม station", en: "Change bin liners at stations." }, priority: "if-free", shift: ["morning"] },
            { id: "ms-f-6", text: { th: "ช่วยงานอื่นตามความเหมาะสม", en: "Help with other tasks as appropriate." }, priority: "if-free", shift: ["morning"] }
          ]
        },
        {
          title: { th: "ก่อนจบชิพเช้า (Before Finishing Shift)", en: "Before Finishing Shift" },
          items: [
            { id: "ms-e-1", text: { th: "งานล้างไม่ค้างมากเกินไป", en: "Washing is not piled up too much." }, priority: "before-finish", shift: ["morning"] },
            { id: "ms-e-2", text: { th: "พื้นที่ล้างจานสะอาดและพร้อมใช้งานต่อ", en: "Dishwashing area is clean and ready for the next shift." }, priority: "before-finish", shift: ["morning"] },
            { id: "ms-e-3", text: { th: "ขยะและกล่องกระดาษถูกนำไปทิ้งตามจุดที่กำหนด", en: "Rubbish and cardboard boxes are taken out." }, priority: "before-finish", shift: ["morning"] },
            { id: "ms-e-4", text: { th: "ของใช้จำเป็นได้รับการเติมไว้แล้ว", en: "Necessary supplies are restocked." }, priority: "before-finish", shift: ["morning"] }
          ]
        }
      ]
    },
    {
      id: "evening-shift",
      title: { th: "5. Evening Shift Duties", en: "5. Evening Shift Duties" },
      icon: "moon",
      subsections: [
        {
          title: { th: "หน้าที่หลัก (Main Duties)", en: "Main Duties" },
          items: [
            { id: "es-m-1", text: { th: "ล้างงานต่อจากชิพเช้า", en: "Continue washing from the morning shift." }, shift: ["evening"] },
            { id: "es-m-2", text: { th: "ควบคุมไม่ให้ของกองในช่วง service", en: "Control the flow so items don't pile up during service." }, priority: "important", shift: ["evening"] },
            { id: "es-m-3", text: { th: "ดูแลให้ของที่จำเป็นถูกล้างและส่งกลับทันเวลา", en: "Ensure necessary items are washed and returned on time." }, shift: ["evening"] },
            { id: "es-m-4", text: { th: "หากมีเวลา ให้ช่วยเติมของหรือช่วย prep พื้นฐาน", en: "If you have time, help restock or do basic prep." }, priority: "if-free", shift: ["evening"] }
          ]
        },
        {
          title: { th: "ถ้ามี 2 คน: Kitchen Hand 1 (If 2 KH: KH 1)", en: "If 2 KH: KH 1" },
          items: [
            { id: "es-k1-1", text: { th: "ดูแลงานล้างเป็นหลัก", en: "Focus mainly on washing." }, shift: ["evening"] },
            { id: "es-k1-2", text: { th: "ควบคุม flow ของพื้นที่ล้าง", en: "Control the flow of the washing area." }, shift: ["evening"] },
            { id: "es-k1-3", text: { th: "ล้างของที่จำเป็นก่อน", en: "Wash necessary items first." }, priority: "do-first", shift: ["evening"] },
            { id: "es-k1-4", text: { th: "ป้องกันไม่ให้รถเข็นล้น", en: "Prevent trolleys from overflowing." }, shift: ["evening"] }
          ]
        },
        {
          title: { th: "ถ้ามี 2 คน: Kitchen Hand 2 (If 2 KH: KH 2)", en: "If 2 KH: KH 2" },
          items: [
            { id: "es-k2-1", text: { th: "เติมจานและอุปกรณ์", en: "Restock plates and equipment." }, shift: ["evening"] },
            { id: "es-k2-2", text: { th: "ตักข้าวและหุงข้าวตามที่เชฟต้องการ", en: "Scoop and cook rice as requested by chefs." }, shift: ["evening"] },
            { id: "es-k2-3", text: { th: "ช่วยดูของที่ใกล้หมด", en: "Keep an eye on low supplies." }, shift: ["evening"] },
            { id: "es-k2-4", text: { th: "ช่วย prep งานเล็ก ๆ เช่น หั่นมะนาว", en: "Help with small prep tasks like cutting lemons." }, shift: ["evening"] },
            { id: "es-k2-5", text: { th: "สลับเข้ามาช่วยงานล้างเมื่อจำเป็น", en: "Switch to help washing when necessary." }, shift: ["evening"] }
          ]
        },
        {
          title: { th: "การหุงข้าว (Cooking Rice)", en: "Cooking Rice" },
          items: [
            { id: "es-rc-1", text: { th: "อย่าพยายามให้ข้าวหมดหม้อ ควรหุงข้าวอยู่เสมอ", en: "Don't let the rice run out; always keep cooking." }, priority: "important", shift: ["evening"] },
            { id: "es-rc-2", text: { th: "ร้านใกล้ปิดหรือประมาณ 20:30 น. ค่อยหยุดหุงถ้าไม่ยุ่ง (หรือไม่ชัวร์ให้ถามเชฟ)", en: "Stop cooking around 8:30 PM or near closing if not busy. If unsure, ask the chef." }, shift: ["evening"] }
          ]
        },
        {
          title: { th: "การพัก (Breaks)", en: "Breaks" },
          items: [
            { id: "es-b-1", text: { th: "หากช่วงเริ่มงานยังไม่ยุ่ง ควรสลับกันพักเบรกในช่วงต้นชิพ เพื่อหลีกเลี่ยงการพักช้าในช่วงที่ร้านยุ่ง", en: "If the start of the shift isn't busy, take turns taking breaks early to avoid late breaks during the rush." }, shift: ["evening"] }
          ]
        },
        {
          title: { th: "ขยะช่วงเย็น (Evening Rubbish)", en: "Evening Rubbish" },
          items: [
            { id: "es-r-1", text: { th: "หากถังขยะเกินครึ่ง และใกล้เข้าสู่ช่วง peak ประมาณ 5–6 โมงเย็น ให้เปลี่ยนถุงขยะล่วงหน้า", en: "If bins are over half full before the 5-6 PM peak, change the liners in advance." }, priority: "important", shift: ["evening"] }
          ]
        }
      ]
    },
    {
      id: "closing-duties",
      title: { th: "6. Closing Duties", en: "6. Closing Duties" },
      icon: "check-square",
      items: [
        { id: "cd-1", text: { th: "ก่อนปิดครัว ต้องช่วยกันตรวจสอบและทำความสะอาดพื้นที่ให้พร้อมสำหรับวันถัดไป", en: "Before closing the kitchen, help check and clean the area for the next day." }, shift: ["closing"] },
        { id: "cd-2", text: { th: "ตักข้าวที่เหลือใส่ถาดเทย์สำหรับเตรียมทำข้าวผัดของวันพรุ่งนี้", en: "Scoop leftover rice into trays to prep for tomorrow's fried rice." }, priority: "before-finish", shift: ["closing"] },
        { id: "cd-3", text: { th: "เช็ดโต๊ะและตรวจสอบความสะอาดของแต่ละ station", en: "Wipe tables and check the cleanliness of each station." }, priority: "before-finish", shift: ["closing"] },
        { id: "cd-4", text: { th: "เติมข้าวใส่ถังตามที่ร้านกำหนด", en: "Refill rice bins as required." }, priority: "before-finish", shift: ["closing"] },
        { id: "cd-5", text: { th: "ทำความสะอาดพื้นที่รอบเครื่องล้างจาน", en: "Clean the area around the dishwasher." }, priority: "before-finish", shift: ["closing"] },
        { id: "cd-6", text: { th: "ระบายน้ำออกจากเครื่อง", en: "Drain water from the machine." }, priority: "before-finish", shift: ["closing"] },
        { id: "cd-7", text: { th: "ทำความสะอาดเดรน 2 รอบ", en: "Clean the drains twice." }, priority: "before-finish", shift: ["closing"] },
        { id: "cd-8", text: { th: "เช็ดผนังบริเวณ station ล้างจาน", en: "Wipe the walls around the dishwashing station." }, priority: "before-finish", shift: ["closing"] },
        { id: "cd-9", text: { th: "ตรวจสอบว่าพื้นที่พร้อมสำหรับการเปิดงานในวันถัดไป", en: "Ensure the area is ready for opening the next day." }, priority: "before-finish", shift: ["closing"] }
      ]
    }
  ]
};
