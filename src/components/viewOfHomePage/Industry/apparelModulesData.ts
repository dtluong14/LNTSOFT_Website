import React from 'react'
import {
  Briefcase,
  Calculator,
  Scissors,
  CalendarCheck,
  LayoutGrid,
  Clock,
  Sparkles,
  Boxes,
  Database,
  Warehouse,
  GitBranch,
  Crosshair,
  Factory,
  ShieldCheck,
  Droplets,
  Shirt,
  PackageCheck,
  Package,
  Globe,
  FileText,
  Landmark,
  BarChart3,
  LayoutList,
} from 'lucide-react'
import type {
  ShowcaseImage,
  ShowcaseWorkflowStep,
} from '@/components/common/ModuleShowcaseModal'
import odermanagement1 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic1.png'
import odermanagement2 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic2.png'
import odermanagement3 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic3.png'
import odermanagement4 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic4.png'
import odermanagement5 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic5.png'
import odermanagement6 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic6.png'
import odermanagement7 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic7.png'

export type { ShowcaseImage, ShowcaseWorkflowStep }

export interface ApparelModuleDetail {
  id: string
  number: number
  lines: string[]
  fullName: string
  url: string
  icon: React.ComponentType<{ size?: number; className?: string }>

  // =========================================================================
  // DỮ LIỆU NỘI DUNG, GALLERY (1-8 ẢNH) & WORKFLOW (3-10 BƯỚC) CÓ THỂ MỞ RỘNG:
  // =========================================================================
  title?: string
  description?: string
  image?: string
  images?: Array<string | ShowcaseImage>
  features?: string[]
  workflowTitle?: string
  workflowSteps?: ShowcaseWorkflowStep[]
  ctaLabel?: string
}

export const apparelModulesData: ApparelModuleDetail[] = [
  {
    id: 'order-management',
    number: 1,
    lines: ['ORDER', 'MANAGEMENT'],
    fullName: 'Order Management',
    url: '#order-management',
    icon: Briefcase,
    title: 'Garment Order Management System',
    description:
      'A comprehensive order management solution designed to manage the entire order lifecycle. It provides real-time order visibility and effective monitoring to ensure on-time delivery.',
    images: [
      {
        src: odermanagement1,
        title: 'Order Analysis Reports & Dashboard',
        caption: 'Centralized order performance & KPI overview',
      },
      {
        src: odermanagement2,
        title: 'Order Revenue Forecast Analysis',
        caption: 'Projected vs confirmed order revenue analytics',
      },
      {
        src: odermanagement3,
        title: 'Material & Production Master Planning',
        caption: 'Synchronized style item & capacity demand planning',
      },
      {
        src: odermanagement4,
        title: 'Order Status Monitoring & Control',
        caption: 'End-to-end milestone and delivery tracking',
      },
      {
        src: odermanagement5,
        title: 'Order Execution Management',
        caption: 'Live shop-floor order allocation & line throughput',
      },
      {
        src: odermanagement6,
        title: 'Order Notification & Alerts',
        caption: 'Automated variance warnings & escalation logs',
      },
      {
        src: odermanagement7,
        title: 'Order Work Notes & Document Management',
        caption: 'Mobile & cross-department order notes & approvals',
      },
    ],
    features: [
      'Block/Projection Order Management',
      'Forecast Order Management',
      'Confirmed Order Management',
      'Material & Production Master Planning',
      'Order Execution Management',
      'Order Status Monitoring & Control',
      'Order Analysis Reports & Dashboard',
      'Order Revenue Forecast Analysis',
      'Order Notification & Alerts',
      'Order Work Notes & Document Management',
    ],
    workflowTitle: 'Workflow Management',
    workflowSteps: [
      {
        step: 1,
        title: 'Customer Order Entry',
        description:
          'Record customer purchase orders (POs), product/item details (including SKU), order quantities, and delivery information.',
      },
      {
        step: 2,
        title: 'Order Validation & Approval',
        description:
          'Validate order information and obtain authorization for order execution.',
      },
      {
        step: 3,
        title: 'Order Change Management',
        description: 'Manage amendments and cancellations',
      },
      {
        step: 4,
        title: 'Order Scheduling',
        description: 'Manage requested delivery dates and order priorities',
      },
      {
        step: 5,
        title: 'Order Release & Stock Allocation',
        description:
          'Coordinate production and reserve and allocate finished goods (FG) stock.',
      },
      {
        step: 6,
        title: 'Order Fulfillment Tracking',
        description: 'Track ordered, confirmed, produced, and outstanding quantities',
      },
      {
        step: 7,
        title: 'Backorder Management',
        description: 'Manage unfulfilled order quantities',
      },
      {
        step: 8,
        title: 'Order Status & Reporting',
        description: 'Monitor order progress and fulfillment performance',
      },
    ],
  },
  {
    id: 'costing',
    number: 2,
    lines: ['COSTING'],
    fullName: 'Product Lifecycle Costing',
    url: '#costing',
    icon: Calculator,
    title: 'Pre & Post Production Garment Costing',
    description: 'Dynamic Bill of Materials (BOM) roll-up, CM (Cut & Make) analysis, fabric yield calculations, and real-time margin variance comparisons.',
    features: [
      'Comprehensive Fabric & Trim Costing',
      'Dynamic CM & Overhead Calculation',
      'Pre-Costing vs Actual Cost Variance',
      'Currency & Export Duty Modeling',
    ],
  },
  {
    id: 'sampling',
    number: 3,
    lines: ['SAMPLING'],
    fullName: 'Style Sampling Management (SSM)',
    url: '#sampling',
    icon: Crosshair,
    title: 'Style Sampling & Approval Tracking (SSM)',
    description: 'Track proto samples, fit approvals, size sets, and pre-production approval samples with direct buyer feedback and photo logs.',
    features: [
      'Sample Request & Technician Assignment',
      'Fit, Proto & Size-Set Approval Workflow',
      'Pattern & Tech-Pack Revision Logs',
      'Sample Room Capacity & Lead Time',
    ],
  },
  {
    id: 'ppc',
    number: 4,
    lines: ['PPC'],
    fullName: 'Production Planning & Control (PPC)',
    url: '#ppc',
    icon: CalendarCheck,
    title: 'Production Scheduling & Control (PPC)',
    description: 'The production scheduling tool automatically calculates the Manufacturing Order (MO) target lead time based on available hours and sequencing rules. Offers forward and backward scheduling with graphical load boards.',
    features: [
      'Auto Create the Order Schedule',
      'Real-time Status Monitoring Console',
      'Optimized Resource & Machine Utilization',
      'Variance Analysis & Automated Alerts',
    ],
  },
  {
    id: 'planning-board',
    number: 5,
    lines: ['PLANNING', 'BOARD'],
    fullName: 'Sewing Team Details Planning Board',
    url: '#planning-board',
    icon: LayoutGrid,
    title: 'Sewing Line Balancing & Detail Planning Board',
    description: 'Interactive visual Gantt chart for hourly sewing line loading, SAM/SMV allocations, operator skill grading, and target output balancing.',
    features: [
      'Visual Line-Loading Gantt Chart',
      'SMV & Operator Skill Grade Matrix',
      'Hourly Pitch & Bottle-Neck Heatmap',
      'Real-time Line Balancing Adjustments',
    ],
  },
  {
    id: 'tna',
    number: 6,
    lines: ['TNA'],
    fullName: 'Time and Action (T&A)',
    url: '#tna',
    icon: Clock,
    title: 'Time & Action Calendar (T&A)',
    description: 'Automated critical path milestones from PO receipt to ship date, with proactive alert triggers for potential production delays.',
    features: [
      'Automated Critical Path Milestone Generator',
      'Color-Coded Status & Escalation Triggers',
      'Departmental Task Assignment & Deadlines',
      'Cross-department Planned vs Actual Audit',
    ],
  },
  {
    id: 'ai-bom',
    number: 7,
    lines: ['AI BOM'],
    fullName: 'AI Bill of Materials',
    url: '#ai-bom',
    icon: Sparkles,
    title: 'Intelligent Bill of Materials (AI BOM)',
    description: 'Predictive consumption modeling, automated marker shrinkage compensation, and automated thread/trim formula generation.',
    features: [
      'Smart Fabric Consumption Prediction',
      'Automated Trim & Thread Calculations',
      'Auto-Parsing Tech-Pack Specifications',
      'Material Waste Reduction Algorithms',
    ],
  },
  {
    id: 'material-management',
    number: 8,
    lines: ['MATERIAL', 'MANAGEMENT'],
    fullName: 'Material Management',
    url: '#material-management',
    icon: Boxes,
    title: 'Raw Material Sourcing & Allocation',
    description: 'Track yarn, greige fabric, finished rolls, trims, and packaging materials with automated purchase indent generation and reservations.',
    features: [
      'Automated Purchase Indent Creation',
      'Fabric Lot & Shade Band Segregation',
      'Order-wise Raw Material Reservation',
      'Supplier Delivery Lead-Time Scoring',
    ],
  },
  {
    id: 'rm-inventory',
    number: 9,
    lines: ['RM', 'INVENTORY'],
    fullName: 'Inventory Management System (IMS)',
    url: '#rm-inventory',
    icon: Database,
    title: 'Raw Material Inventory & Lot Tracking',
    description: 'Real-time stock ledger, roll-by-roll barcode tracking, 4-point fabric inspection grading, and aging stock alerts.',
    features: [
      'Barcode Roll Inventory & Shade Binning',
      '4-Point Fabric Inspection System',
      'Shrinkage & Width Batch Recording',
      'Dead-Stock & Excess Material Alerts',
    ],
  },
  {
    id: 'warehouse',
    number: 10,
    lines: ['RM', 'WAREHOUSE'],
    fullName: 'Warehouse Management System (WMS)',
    url: '#warehouse',
    icon: Warehouse,
    title: 'Raw Material Warehouse Management (WMS)',
    description: 'Automated warehouse layout mapping, smart put-away routing, picking lists for cutting rooms, and real-time reconciliation.',
    features: [
      'Smart Put-Away & Bin Allocation',
      'FIFO Fabric Roll Picking for Cutting',
      'Handheld Terminal (HHT) Integration',
      'Cycle Count & Physical Stock Audits',
    ],
  },
  {
    id: 'mrp',
    number: 11,
    lines: ['MRP'],
    fullName: 'Material Requirements Planning (MRP)',
    url: '#mrp',
    icon: LayoutList,
    title: 'Material Requirements Planning (MRP)',
    description: 'Calculate net raw material requirements by exploding multi-level BOMs against existing free stock and open purchase orders.',
    features: [
      'Multi-Level BOM Explosion Analysis',
      'Net Demand vs Free Stock Calculation',
      'Procurement Lead-Time Optimization',
      'Shortage Warnings & Expedite Requests',
    ],
  },
  {
    id: 'cut-plan',
    number: 12,
    lines: ['CUT PLAN'],
    fullName: 'Cut Plan',
    url: '#cut-plan',
    icon: Scissors,
    title: 'Fabric Cut Order Planning & Marker Optimization',
    description: 'Optimized cut order generation, fabric roll grouping by shade and shrinkage, ply height calculation, and end-bit reduction.',
    features: [
      'Marker Ratio & Roll Optimization',
      'End-Loss & Fabric Waste Minimization',
      'Automated Bundle Ticket Generation',
      'Shade-Wise Plies & Lay Control',
    ],
  },
  {
    id: 'mes',
    number: 13,
    lines: ['MES'],
    fullName: 'Manufacturing Execution System (MES)',
    url: '#mes',
    icon: Factory,
    title: 'Shop-Floor Manufacturing Execution (MES)',
    description: 'Real-time tablet-based sewing line tracking, RFID bundle scans, individual operator efficiency calculation, and hourly output dashboards.',
    features: [
      'RFID / Barcode Bundle Tracking',
      'Real-Time Line Output & WIP Monitoring',
      'Individual Operator Efficiency & Incentive',
      'Sewing Machine Downtime Tracking',
    ],
  },
  {
    id: 'quality',
    number: 14,
    lines: ['QUALITY'],
    fullName: 'Quality Management System',
    url: '#quality',
    icon: ShieldCheck,
    title: 'Quality Management & Inline Inspection (QMS)',
    description: 'Traffic light inline QC checkpoints, end-of-line tablet inspections, defect heatmap visualization, and AQL final audits.',
    features: [
      'Digital 7-0 Inspection & Traffic Light QC',
      'Garment Defect Heatmap by Operation',
      'Root Cause Analysis (RCA) Reports',
      'Final AQL Standard Audit Validation',
    ],
  },
  {
    id: 'washing-laundry',
    number: 15,
    lines: ['WASHING /', 'LAUNDRY'],
    fullName: 'Washing & Industrial Laundry',
    url: '#washing-laundry',
    icon: Droplets,
    title: 'Industrial Garment Washing & Finishing Management',
    description: 'Batch-wise washing formula control, chemical dosage logs, dry-process tracking (whiskering, scraping), and shrinkage re-checks.',
    features: [
      'Wash Recipe & Chemical Formulation Logs',
      'Batch-Wise Wash Loading & Drying Cycles',
      'Dry Processing & Special Effects Control',
      'Post-Wash Shade & Dimension Approvals',
    ],
  },
  {
    id: 'finishing',
    number: 16,
    lines: ['FINISHING'],
    fullName: 'Garment Finishing',
    url: '#finishing',
    icon: Shirt,
    title: 'Garment Finishing & Pressing Operations',
    description: 'Track thread trimming, ironing/pressing stations, metal detection audits, hand tags, and final garment folding inspection.',
    features: [
      'Ironing & Pressing Station Allocation',
      'Needle & Metal Detection Audit Log',
      'Folding, Tagging & Polybag Verification',
      'Finishing Line Hourly Throughput',
    ],
  },
  {
    id: 'fg-iwms',
    number: 17,
    lines: ['FG_IWMS'],
    fullName: 'Finished Goods Inventory & WMS',
    url: '#fg-iwms',
    icon: PackageCheck,
    title: 'Finished Goods Inventory & Warehouse (FG-IWMS)',
    description: 'Carton barcode generation, multi-tier warehouse pallet allocation, carton-level packing list audit, and real-time inventory ledger.',
    features: [
      'Carton Barcode & Pallet Bin Location',
      'Buyer Pre-Packing Matrix Validation',
      'Real-Time Finished Goods Stock Balance',
      'CBM & Container Staging Optimization',
    ],
  },
  {
    id: 'pick-to-pack',
    number: 18,
    lines: ['PICK TO', 'PACK'],
    fullName: 'Pick to Pack Management',
    url: '#pick-to-pack',
    icon: Package,
    title: 'Pick to Pack & Scan Verification',
    description: 'Ensure 100% carton accuracy with barcode scan-pack verification, solid and ratio packing rules, and automatic packing slip printing.',
    features: [
      'Solid / Assorted Ratio Pack Checking',
      'Scan-to-Carton Weight & Quantity Audit',
      'Automated Shipping Mark & Label Printing',
      'Zero Shipping Error Prevention Protocol',
    ],
  },
  {
    id: 'sales-distribution',
    number: 19,
    lines: ['SALES &', 'DISTRIBUTION'],
    fullName: 'Sales & Distribution Management',
    url: '#sales-distribution',
    icon: Globe,
    title: 'Sales & Global Distribution Channels',
    description: 'Manage international buyer dispatch schedules, logistics agent coordination, commercial delivery notes, and retail distributor fulfillment.',
    features: [
      'Buyer Distribution & Multi-Drop Dispatch',
      '3PL Logistics Coordination & Freight Logs',
      'Delivery Notes & Goods Outward Records',
      'Real-Time Channel Inventory Visibility',
    ],
  },
  {
    id: 'shipping-invoicing',
    number: 20,
    lines: ['SHIPPING &', 'INVOICING'],
    fullName: 'Shipping & Invoicing Management (SIM)',
    url: '#shipping-invoicing',
    icon: FileText,
    title: 'Export Shipping & Documentation (SIM)',
    description: 'Generate commercial invoices, export packing lists, bill of lading (B/L) tracking, customs declarations, and LC documentation.',
    features: [
      'Commercial Invoice & Packing List Generator',
      'Letter of Credit (LC) & Bank Document Tracking',
      'Container Stuffing Plan & Seal Recording',
      'Export Customs & Certificate of Origin Logs',
    ],
  },
  {
    id: 'management-accounting',
    number: 21,
    lines: ['MANAGEMENT', 'ACCOUNTING'],
    fullName: 'Management Accounting',
    url: '#management-accounting',
    icon: Landmark,
    title: 'Garment Enterprise Management Accounting',
    description: 'Order-wise profitability analysis, actual factory overhead absorption, foreign exchange gain/loss, and real-time executive financial statements.',
    features: [
      'Order-Wise Profit & Loss (P&L) Ledger',
      'Actual Factory Cost & Overhead Absorption',
      'Accounts Receivable (AR) & Buyer Aging',
      'Real-time Balance Sheet & Cashflow Forecast',
    ],
  },
  {
    id: 'analytics-bi',
    number: 22,
    lines: ['ANALYTICS,', 'BI & REPORTS'],
    fullName: 'Analytics, Reporting and BI',
    url: '#analytics-bi',
    icon: BarChart3,
    title: 'Executive Analytics & Factory BI Dashboards',
    description: 'Cross-plant production performance reports, inventory turn rates, factory efficiency trends, and predictive business intelligence decision support.',
    features: [
      'Production Performance & Efficiency Trends',
      'Inventory Turn Rates & Raw Material Analysis',
      'Garment Manufacturing Cost Analysis Reports',
      'Executive KPI Dashboards & Decision Support',
    ],
  },
]

