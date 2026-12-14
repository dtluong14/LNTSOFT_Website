import React from 'react'
import {
  Briefcase,
  Calculator,
  Scissors,
  CalendarCheck,
  Clock,
  Sparkles,
  Boxes,
  Database,
  Warehouse,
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
  Target,
  Timer,
  Wrench,
  Handshake,
  TriangleAlert,
  Users,
  ClipboardCheck,
  CopyCheck,
  Zap,
  Eye,
  TrendingUp,
  Tablet,
  Tag,
  ScanBarcode,
  Scale,
  ClipboardList,
  FilePlus2,
  ListChecks,
  Truck,
  Smartphone,
  Activity,
  GitCompareArrows,
  AlertTriangle,

  QrCode,
  Grid,
  GitBranch,
  Plug,

  AlertCircle,
} from 'lucide-react'
import type {
  ShowcaseBenefitItem,
  ShowcaseModalItem,
  ShowcaseTextCard,
  ShowcaseWorkflowStep,
} from '@/components/common/ModuleShowcaseModal'
import odermanagement1 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic1.png'
import odermanagement2 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic2.png'
import odermanagement3 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic3.png'
import odermanagement4 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic4.png'
import odermanagement5 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic5.png'
import odermanagement6 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic6.png'
import odermanagement7 from '@/assets/components/industryPage/ListModule/1_OrderManagement/pic7.png'
import costingOverview from '@/assets/components/industryPage/ListModule/2_Costing/Overview.png'
import samplingOverview from '@/assets/components/industryPage/ListModule/3_Sampling/Overview.png'
import ppcOverview from '@/assets/components/industryPage/ListModule/4_PPC/Overview.png'
import ppc1 from '@/assets/components/industryPage/ListModule/4_PPC/pic1.png'
import ppc2 from '@/assets/components/industryPage/ListModule/4_PPC/pic2.png'
import ppc3 from '@/assets/components/industryPage/ListModule/4_PPC/pic3.png'
import ppc4 from '@/assets/components/industryPage/ListModule/4_PPC/pic4.png'
import ppc5 from '@/assets/components/industryPage/ListModule/4_PPC/pic5.png'
import ppc6 from '@/assets/components/industryPage/ListModule/4_PPC/pic6.png'
import ppc7 from '@/assets/components/industryPage/ListModule/4_PPC/pic7.png'
import tnaOverview from '@/assets/components/industryPage/ListModule/5_TNA/Overview.png'
import rm_ManagementPlanningOverview from '@/assets/components/industryPage/ListModule/6_Management_Planning/Overview.png'
import rm_Management1 from '@/assets/components/industryPage/ListModule/6_Management_Planning/pic1.png'
import RM_recurementOverview from '@/assets/components/industryPage/ListModule/7_RM_Recurement/Overview.png'
import rm_recurement1 from '@/assets/components/industryPage/ListModule/7_RM_Recurement/pic1.png'
import rm_recurement2 from '@/assets/components/industryPage/ListModule/7_RM_Recurement/pic2.png'
import rm_recurement3 from '@/assets/components/industryPage/ListModule/7_RM_Recurement/pic3.png'
import rm_recurement4 from '@/assets/components/industryPage/ListModule/7_RM_Recurement/pic4.png'
import rm_recurement5 from '@/assets/components/industryPage/ListModule/7_RM_Recurement/pic5.png'
import rm_inventoryOverview from '@/assets/components/industryPage/ListModule/8_RM_Inventory/Overview.png'
import rm_inventory1 from '@/assets/components/industryPage/ListModule/8_RM_Inventory/pic1.png'
import rm_inventory2 from '@/assets/components/industryPage/ListModule/8_RM_Inventory/pic2.png'
import rm_inventory3 from '@/assets/components/industryPage/ListModule/8_RM_Inventory/pic3.png'
import rm_inventory4 from '@/assets/components/industryPage/ListModule/8_RM_Inventory/pic4.png'
import rm_inventory5 from '@/assets/components/industryPage/ListModule/8_RM_Inventory/pic5.png'
import rm_inventory6 from '@/assets/components/industryPage/ListModule/8_RM_Inventory/pic6.png'

import mo_managementOverview from '@/assets/components/industryPage/ListModule/9_MO_Management/Overview.png'
import mo_management1 from '@/assets/components/industryPage/ListModule/9_MO_Management/pic1.png'
import mo_management2 from '@/assets/components/industryPage/ListModule/9_MO_Management/pic2.png'
import mo_management3 from '@/assets/components/industryPage/ListModule/9_MO_Management/pic3.png'
import mo_management4 from '@/assets/components/industryPage/ListModule/9_MO_Management/pic4.png'
import mo_management5 from '@/assets/components/industryPage/ListModule/9_MO_Management/pic5.png'
import mo_management6 from '@/assets/components/industryPage/ListModule/9_MO_Management/pic6.png'
import mo_management7 from '@/assets/components/industryPage/ListModule/9_MO_Management/pic7.png'

import mo_mrpOverview from '@/assets/components/industryPage/ListModule/10_MRP/Overview.png'

import cutPlanOverview from '@/assets/components/industryPage/ListModule/11_CutPlan/Overview.png'
import cutPlan1 from '@/assets/components/industryPage/ListModule/11_CutPlan/pic1.png'
import cutPlan2 from '@/assets/components/industryPage/ListModule/11_CutPlan/pic2.png'
import cutPlan3 from '@/assets/components/industryPage/ListModule/11_CutPlan/pic3.png'
import cutPlan4 from '@/assets/components/industryPage/ListModule/11_CutPlan/pic4.png'
import cutPlan5 from '@/assets/components/industryPage/ListModule/11_CutPlan/pic5.png'
import cutPlan6 from '@/assets/components/industryPage/ListModule/11_CutPlan/pic6.png'
import cutPlan7 from '@/assets/components/industryPage/ListModule/11_CutPlan/pic7.png'
import cutPlan8 from '@/assets/components/industryPage/ListModule/11_CutPlan/pic8.png'

import cuttingOverview from '@/assets/components/industryPage/ListModule/12_CUTTING/Overview.png'
import sewingOverview from '@/assets/components/industryPage/ListModule/13_SEWING/Overview.png'
import washingOverview from '@/assets/components/industryPage/ListModule/14_WASHING/Overview.png'
import finishingOverview from '@/assets/components/industryPage/ListModule/15_FINISHING/Overview.png'
import shipmentPlanningOverview from '@/assets/components/industryPage/ListModule/16_SHIPMENT_PLANNING/Overview.png'
import pickingParkingOverview from '@/assets/components/industryPage/ListModule/17_PICKING_PACKING/Overview.png'
import finishGoodOverview from '@/assets/components/industryPage/ListModule/18_FG_INVENTORY/Overview.png'
import dispatchShippingOverview from '@/assets/components/industryPage/ListModule/19_DISPATCH_SHIPPING/Overview.png'
import dispatchShipping1 from '@/assets/components/industryPage/ListModule/19_DISPATCH_SHIPPING/pic1.png'
import dispatchShipping2 from '@/assets/components/industryPage/ListModule/19_DISPATCH_SHIPPING/pic2.png'
import dispatchShipping3 from '@/assets/components/industryPage/ListModule/19_DISPATCH_SHIPPING/pic3.png'
import dispatchShipping4 from '@/assets/components/industryPage/ListModule/19_DISPATCH_SHIPPING/pic4.png'
import dispatchShipping5 from '@/assets/components/industryPage/ListModule/19_DISPATCH_SHIPPING/pic5.png'
import dispatchShipping6 from '@/assets/components/industryPage/ListModule/19_DISPATCH_SHIPPING/pic6.png'
import dispatchShipping7 from '@/assets/components/industryPage/ListModule/19_DISPATCH_SHIPPING/pic7.png'
import dispatchShipping8 from '@/assets/components/industryPage/ListModule/19_DISPATCH_SHIPPING/pic8.png'

import managementAccountingOverview from '@/assets/components/industryPage/ListModule/20_MANAGEMENT_ACCOUNTING/Overview.png'

import analyticsBIOverview from '@/assets/components/industryPage/ListModule/21_ANALYTICS_BI/Overview.png'
import analyticsBI1 from '@/assets/components/industryPage/ListModule/21_ANALYTICS_BI/pic1.png'
import analyticsBI2 from '@/assets/components/industryPage/ListModule/21_ANALYTICS_BI/pic2.png'
import analyticsBI3 from '@/assets/components/industryPage/ListModule/21_ANALYTICS_BI/pic3.png'
import analyticsBI4 from '@/assets/components/industryPage/ListModule/21_ANALYTICS_BI/pic4.png'
import analyticsBI5 from '@/assets/components/industryPage/ListModule/21_ANALYTICS_BI/pic5.png'
import analyticsBI6 from '@/assets/components/industryPage/ListModule/21_ANALYTICS_BI/pic6.png'
import analyticsBI7 from '@/assets/components/industryPage/ListModule/21_ANALYTICS_BI/pic7.png'
import analyticsBI8 from '@/assets/components/industryPage/ListModule/21_ANALYTICS_BI/pic8.png'
import analyticsBI9 from '@/assets/components/industryPage/ListModule/21_ANALYTICS_BI/pic8.png'
export type {
  ShowcaseBenefitItem,
  ShowcaseTextCard,
  ShowcaseWorkflowStep,
}

export interface ApparelModuleDetail extends ShowcaseModalItem {
  id: string
  number: number
  lines: string[]
  fullName: string
  url: string
  icon: React.ComponentType<{ size?: number; className?: string }>
}

export const apparelModulesData: ApparelModuleDetail[] = [
  {
    id: 'order-management',
    number: 1,
    lines: ['ORDER', 'MANAGEMENT'],
    fullName: 'Order Management',
    url: '#order-management',
    icon: Briefcase,
    description:
      'A comprehensive order management solution designed to manage the entire order lifecycle. It provides real-time order visibility and effective monitoring to ensure on-time delivery.',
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
    images: [
      odermanagement1,
      odermanagement2,
      odermanagement3,
      odermanagement4,
      odermanagement5,
      odermanagement6,
      odermanagement7,
    ],
  },
  {
    id: 'costing',
    number: 2,
    lines: ['COSTING'],
    fullName: 'Order Costing & Proactive Budgeting',
    url: '#costing',
    icon: Calculator,
    description:
      'This helps businesses plan and control order costs, keep sourcing activities within budget, protect profit margins, and improve financial visibility and operational efficiency throughout the sourcing process.',
    features: [
      'Order Target Costing',
      'Order Budget Planning',
      'Pre-Production Cost Sheet Management',
      'Budget vs. Purchase Order Validation',
      'Actual Cost Sheet Management',
      'Actual vs. Budget Variance Analysis',
    ],
    workflowImage: costingOverview,
    keyBenefits: [
      { icon: Target, title: 'Accurate Budget Forecasting' },
      { icon: Timer, title: 'Real-Time Budget Monitoring' },
      { icon: Wrench, title: 'Dynamic Adjustments' },
      { icon: Handshake, title: 'Improved Supplier Negotiations' },
      { icon: TriangleAlert, title: 'Risk Mitigation' },
      { icon: Users, title: 'Supports Strategic Decision-Making' },
      { icon: ClipboardCheck, title: 'Transparency and Accountability' },
      { icon: Calculator, title: 'Streamlined Automation of budgeting tasks' },
    ],
  },
  {
    id: 'sampling',
    number: 3,
    lines: ['SAMPLING'],
    fullName: 'Style Sampling Management (SSM)',
    url: '#sampling',
    icon: Crosshair,
    description:
      'A digital sampling management system that simplifies collaboration, reduces delays, and provides better visibility and control throughout the sampling process.',
    features: [
      'Product/ Style Details Management',
      'Style Sample Types Management',
      'Sampling Work Order Management',
      'Sampling Material Management (Optional)',
      'Sampling Status Monitoring & Control',
      'Sampling Follow-up Notifications & Reminders',
      'Sampling Analysis Reports & Dashboard',
      'Customer Feedback Management',
      'Sampling Statistics, MI Reporting & Analysis',
    ],
    workflowTitle: 'Overview',
    workflowImage: samplingOverview,
    keyBenefits: [
      { icon: Database, title: 'Improve sampling data accuracy and accessibility.' },
      { icon: CopyCheck, title: 'Eliminate duplicate data entry and handling.' },
      { icon: Zap, title: 'Identify and resolve sampling process issues quickly.' },
      { icon: Eye, title: 'Gain real-time visibility and full sample traceability.' },
      { icon: Users, title: 'Enhance team productivity and accountability.' },
      { icon: ShieldCheck, title: 'Maintain better control over the sampling process.' },
      { icon: Timer, title: 'Minimize process delays and failures.' },
      { icon: TrendingUp, title: 'Maximize resource utilization and sampling performance' },
    ],
  },
  {
    id: 'ppc',
    number: 4,
    lines: ['PPC'],
    fullName: 'Production Planning & Control (PPC)',
    url: '#ppc',
    icon: CalendarCheck,
    description:
      'A digital sampling management system that simplifies collaboration, reduces delays, and provides better visibility and control throughout the sampling process.',
    features: [
      'Production Capacity & Fulfillment Analytics',
      'High-Level Capacity Planning Board',
      'Production Workflow Scheduling',
      'Sewing Team-Level Detailed Planning & Planning Board',
      'Production Workflow Status Monitoring & Control Console',
      'Production Workflow Performance Analytics & Reporting',
    ],
    workflowTitle: 'Overview',
    workflowImage: ppcOverview,
    images: [ppc1, ppc2, ppc3, ppc4, ppc5, ppc6, ppc7],
  },
  // {
  //   id: 'planning-board',
  //   number: 5,
  //   lines: ['PLANNING', 'BOARD'],
  //   fullName: 'Sewing Team Details Planning Board',
  //   url: '#planning-board',
  //   icon: LayoutGrid,
  //   description: 'Interactive visual Gantt chart for hourly sewing line loading, SAM/SMV allocations, operator skill grading, and target output balancing.',
  //   features: [
  //     'Visual Line-Loading Gantt Chart',
  //     'SMV & Operator Skill Grade Matrix',
  //     'Hourly Pitch & Bottle-Neck Heatmap',
  //     'Real-time Line Balancing Adjustments',
  //   ],
  // },
  {
    id: 'tna',
    number: 6,
    lines: ['TNA'],
    fullName: 'Time and Action Calendar (TNA)',
    url: '#tna',
    icon: Clock,
    description:
      'A centralized platform designed to schedule, manage, monitor, and control key order activities and milestones against predefined timelines and delivery commitments. It provides clear visibility of progress and helps ensure all activities are completed on time.',
    features: [
      'TNA Event Generation Based on Customer Order',
      'TNA Event Management & Scheduling',
      'TNA Event Activity Monitoring & Control',
      'TNA Event Follow-Up Notification & Reminders',
      'TNA Exception Handling & Alerts',
      'TNA Event Status Analysis & Reporting',
    ],
    workflowTitle: 'Overview',
    workflowImage: tnaOverview,
    textCards: [
      {
        title: 'Customer Order Details',
        description: 'Customer, style, quantity, delivery date',
      },
      {
        title: 'Event Generation',
        description: 'Generate order-specific events and milestones',
      },
      {
        title: 'Event Management & Scheduling',
        description: 'Assign responsibilities and target dates',
      },
      {
        title: 'Activity Monitoring & Control',
        description: 'Track progress and schedule adherence',
      },
      {
        title: 'Follow-up Notifications & Reminders',
        description: 'Notify users of upcoming and pending activities',
      },
      {
        title: 'Exception Handling & Alerts',
        description: 'Identify delays, risks, and required escalation',
      },
      {
        title: 'Status Analysis & Reporting',
        description: 'Evaluate TNA performance and management KPIs',
      },
    ],
  },
  {
    id: 'rm-management-planning',
    number: 7,
    lines: ['RM Management', ' & Planning'],
    fullName: 'Raw Material (RM) Management & Planning',
    url: '#rm-management-planning',
    icon: Sparkles,
    description:
      'A centralized module for managing raw material master data, standardized BOM structures and material requirements. It automates material consumption calculations and purchasing requirement planning based on order details, Split SKU parameters, ensuring data accuracy and efficient coordination across procurement, inventory, and manufacturing operations.',
    features: [
      'RM Material Item Master Management',
      'Bill of Materials (BOM) Management',
      'Material Requirement & Purchase Planning',
    ],
    functionImage: rm_Management1,
    workflowTitle: 'Overview',
    workflowImage: rm_ManagementPlanningOverview,
    keyBenefits: [
      {
        icon: Database,
        title:
          'Systematic organization, classification, and centralized management of raw material master data.',
      },
      {
        icon: LayoutList,
        title: 'Standardized BOM structures, material specifications, and item attributes.',
      },
      {
        icon: Calculator,
        title:
          'Accurate material consumption estimation and purchasing requirement calculations.',
      },
      {
        icon: Handshake,
        title:
          'Improved coordination across material planning, inventory, procurement, and production operations.',
      },
      {
        icon: PackageCheck,
        title:
          'Enhanced material availability, optimized inventory levels, and improved procurement efficiency.',
      },
    ],
  },
  {
    id: 'procure-management',
    number: 8,
    lines: ['RM', 'PROCUREMENT'],
    fullName: 'Raw Material (RM) Procurement Management',
    url: '#procure-management',
    icon: Boxes,
    description:
      'A comprehensive module for managing the end-to-end raw material procurement process. It provides real-time procurement monitoring and reporting, ensuring transparent purchasing decisions, cost control, timely material acquisition, and seamless coordination with material planning and inventory management.',
    features: [
      'Vendor Management',
      'RM Quotation Management',
      'Vendor & Purchase Price Mapping',
      'Material Purchase Order (MPO) Generation',
      'MPO Approval & Digital Authorization',
      'MPO Amendment & Revision Management',
      'Procurement Status Monitoring, Reporting & Analysis',
    ],
    workflowTitle: 'Overview',
    workflowImage: RM_recurementOverview,
    images: [
      rm_recurement1,
      rm_recurement2,
      rm_recurement3,
      rm_recurement4,
      rm_recurement5,
    ],
  },
  {
    id: 'rm-inventory',
    number: 9,
    lines: ['RM', 'INVENTORY'],
    fullName: 'Raw Material Inventory Management (RMIM)',
    url: '#rm-inventory',
    icon: Database,
    description:
      'A comprehensive raw material inventory management solution that provides real-time inventory visibility, enhances inventory accuracy, reduces material handling time, minimizes stock discrepancies, and optimizes warehouse space utilization.',
    features: [
      'Inbound RM Shipment & Receiving Management',
      'RM Inventory Management & Control',
      'Payment Verification & Financial Integration',
      'Real-Time Stock Monitoring & Traceability',
      'RM Lot/Batch Traceability Management',
      'Digital Quality Inspection & Item Status Management',
      'Inventory Bin Location & Storage Management',
      'Smart PDA-Based Inventory Operations Management',
      'Inventory Analytics, Reporting & Dashboards',
    ],
    workflowTitle: 'Workflow',
    workflowImage: rm_inventoryOverview,
    images: [
      rm_inventory1,
      rm_inventory2,
      rm_inventory3,
      rm_inventory4,
      rm_inventory5,
      rm_inventory6,
    ],
  },
  {
    id: 'mo-management',
    number: 10,
    lines: ['MO', 'MANAGEMENT'],
    fullName: 'Manufacturing Order (MO) Management',
    url: '#mo-management',
    icon: Warehouse,
    description:
      'Enables flexible MO generation for partial, full, or combined sets of confirmed Sales Order PO/SKU details based on production execution requirements and rules. Automatically generates the corresponding MRP linked to each MO. Provides a comprehensive, process-wise production tracking and monitoring console to support production target achievement.',
    features: [
      'MO Generation',
      'MO Production Assignment & Allocation',
      'MO Detail Integration with MRP Generation',
      'Production Plan vs. MO Allocation & Execution',
      'Order-to-MO Status Monitoring Console',
      'MO Production Status Tracking',
      'MO Control & Management',
    ],
    
    workflowTitle: 'Workflow',
    workflowImage: mo_managementOverview,
    images: [
      mo_management1,
      mo_management2,
      mo_management3,
      mo_management4,
      mo_management5,
      mo_management6,
      mo_management7,
    ],
  },
  {
    id: 'mrp',
    number: 11,
    lines: ['MRP'],
    fullName: 'Material Requirements Planning (MRP)',
    url: '#mrp',
    icon: LayoutList,
    description:
      'The MRP Generation Process is a critical component of manufacturing planning, enabling businesses to accurately calculate material requirements, optimize inventory levels, identify material shortages, and ensure timely material availability to meet production targets efficiently.',
    features: [
      'MRP Generation & Requirement Calculation',
      'Material Allocation & Production Readiness',
      'MRP Execution & Production Release Management',
      'MRP Status Monitoring ',
      'MRP Requirements Vs. Actual Material Issuing Control',
    ],
    workflowTitle: 'Overview',
    workflowImage: mo_mrpOverview,
    keyBenefits: [
      {
        icon: Eye,
        title: 'Real-Time Material Allocation Monitoring',
        description:
          'Automatically updates material allocation status to ensure sufficient raw materials are allocated before manufacturing begins.',
      },
      {
        icon: ShieldCheck,
        title: 'Material Issuance Control',
        description:
          'Prevents users from issuing raw materials in quantities exceeding the allocated amounts, ensuring accurate inventory control.',
      },
      {
        icon: TriangleAlert,
        title: 'Production Delay Prevention',
        description:
          'Identifies potential material shortages in advance to minimize production interruptions and downtime caused by material unavailability.',
      },
      {
        icon: Zap,
        title: 'Flexibility & Responsiveness',
        description:
          'Supports quick adjustments to material allocations based on changes in production requirements, order priorities, and manufacturing schedules.',
      },
    ],
  },
  {
    id: 'cut-plan',
    number: 12,
    lines: ['CUT PLAN'],
    fullName: 'Cut Plan Management',
    url: '#cut-plan',
    icon: Scissors,
    description: [
      'A comprehensive cut planning solution designed to streamline and optimise the cutting preparation process. The system automatically generates cut marker groups based on style component-wise fabric details and creates corresponding cut orders by allocating Order, PO, and SKU details to each marker group.',
      'It intelligently allocates fabric rolls according to marker-specific requirements by validating fabric width and shrinkage criteria. The system also automatically generates fabric fulfilment analysis based on approved fabric details and creates pre-cut sheets according to the planned laying plies, ensuring accurate fabric allocation and efficient cutting execution.',
    ],
    features: [
      'Cut Marker Grouping & Cut Order Generation.',
      'Fabric Roll Allocation & Fulfilment Analysis',
      'Marker Plan Creation',
      'Fabric Requestion Note (FRN) Generation ',
      'Cut Lay Planning & Pre-Cut Sheet Generation ',
      'RM WH to CUT WH Fabric Roll Transfer Management',
    ],
    workflowTitle: 'Overview',
    workflowImage: cutPlanOverview,
    images: [
      cutPlan1,
      cutPlan2,
      cutPlan3,
      cutPlan4,
      cutPlan5,
      cutPlan6,
      cutPlan7,
      cutPlan8,
    ],
  },
  {
    id: 'cutting',
    number: 13,
    lines: ['CUTTING'],
    fullName: 'Cutting Production Execution & Control',
    url: '#cutting',
    icon: Scissors,
    description: [
      'A comprehensive cutting production management module designed to streamline and control cutting floor operations,. The system captures actual fabric laying details, automates fabric issuance and management, and provides effective control over cutting production activities and bundle movements.',
      'It also enables sub-process production tracking, digital cut panel quality inspection, and real-time production status monitoring. Upon completion, the system facilitates sewing bundle generation and cut panel issuance to the sewing process, ensuring end-to-end traceability, accurate production control, and smooth workflow integration between cutting and sewing operations.',
    ],
    features: [
      'Actual Production Laying Details Capture',
      'Automated Fabric Issuance & Remnant Management',
      'Cutting Production Control & Cut Bundle Management',
      'Cutting Sub Process Production Tracking ',
      'Cut Panel Quality Inspection & Control ',
      'Cutting Production Status Monitoring & Tracking ',
      'Sewing Bundle Generation & Cut Panel Issuance',
    ],
    workflowTitle: 'Workflow',
    workflowImage: cuttingOverview,
    keyBenefits: [
      {
        icon: CalendarCheck,
        title: 'Cut Table Scheduling & Achievement Monitoring',
      },
      {
        icon: Tablet,
        title: 'Digital Fabric Laying Status Capture in real time',
        description: 'Using tablet-based applications.',
      },
      {
        icon: Boxes,
        title: 'Automated Fabric Issuance & Remnant Management',
      },
      {
        icon: TriangleAlert,
        title: 'Fabric Roll Variance Alerts',
        description: 'In fabric roll consumption.',
      },
      {
        icon: FileText,
        title: 'Automatically generate cut numbering sheets',
        description: 'To provide guidelines.',
      },
      {
        icon: ScanBarcode,
        title: 'Generate cut bundle tickets',
        description:
          'According to business requirements to identify and track cutting WIP.',
      },
      {
        icon: Tag,
        title: 'Generate separate bundle tags for each allocated production sub-process',
        description:
          'Based on the designated order route to manage process-level transactions.',
      },
      {
        icon: LayoutList,
        title: 'Cut Component Status Management',
        description:
          'According to the color, size, shade, shrinkage, and other relevant attributes.',
      },
      {
        icon: Scale,
        title: 'Style Component-Wise Cut Quantity Reconciliation',
        description: 'Against style component details.',
      },
      {
        icon: ClipboardCheck,
        title:
          'Digital Cut Panel Inspection Data Capture with Fabric Roll Identity Traceability & Defect Analysis Generation',
      },
      {
        icon: Eye,
        title:
          'Provide real-time visibility into in-progress and completed cut component inventory status',
      },
      {
        icon: Database,
        title: 'Maintain end-to-end traceability',
        description:
          'From fabric roll issuance and laying through cutting, panel inspection, remnant generation, and final component issuance.',
      },
      {
        icon: ShieldCheck,
        title:
          'Maintain accurate bundle-level and sub-process-level inventory tracking',
        description:
          'To prevent missing panels, incomplete bundles, and inventory discrepancies.',
      },
      {
        icon: BarChart3,
        title:
          'Provide transparent monitoring and analysis of actual fabric utilization',
        description:
          'Including cut components, panel replacements, fabric wastage, and fabric roll variances.',
      },
      {
        icon: TrendingUp,
        title: 'Planned vs. Actual Material Consumption Analysis',
      },
      {
        icon: Sparkles,
        title:
          'Automatically calculate actual fabric consumption (YY) and leverage machine learning',
        description:
          'To forecast future fabric requirements and improve material consumption accuracy.',
      },
    ],
  },
  {
    id: 'sewing',
    number: 14,
    lines: ['SEWING'],
    fullName: 'Sewing Production Execution & Control',
    url: '#sewing',
    icon: ShieldCheck,
    description: [
      'A comprehensive sewing production management module designed to streamline and control sewing floor operations, from bundle receipt and team allocation to operation-wise production tracking and completed output management. The system enables real-time monitoring of sewing team performance, work-in-progress (WIP), and production output, while supporting inline/ Endline inspections and sewing quality management to ensure production accuracy and quality compliance.',
      'It also provides WIP reconciliation, bundle traceability, operator performance and productivity analysis, and real-time shop-floor status monitoring. Upon completion, the system generates batch tags for completed sewing WIP and facilitates seamless transfer to the next production process, ensuring end-to-end production visibility, effective operational control, and on-time production achievement.',
    ],
    features: [
      'Sewing Process Bundle Receipt Acknowledgement',
      'Sewing Team Input & Allocation Tracking',
      'Sewing Operation-Wise Production Tracking',
      'Sewing Team In-Progress WIP Monitoring & Inspection',
      'Sewing Completed Production Output Capture',
      'Sewing Production Quality Inspection & Management',
      'Sewing WIP Reconciliation & Bundle Traceability',
      'Operator Performance & Productivity Analysis',
      'Completed Sewing WIP Batch Tag Generation & Transfer',
      'Real-Time Sewing Shop-Floor Status Monitoring & Analytics',
    ],
    workflowTitle: 'Workflow',
    workflowImage: sewingOverview,

  },
  {
    id: 'washing',
    number: 15,
    lines: ['WASHING'],
    fullName: 'Garment Washing Production Tracking & Monitoring',
    url: '#washing',
    icon: Droplets,
    description: [
      'A comprehensive garment washing WIP management solution designed to track and monitor garment movements throughout the washing process. The system facilitates batch tag generation and tracking, ensuring accurate garment identification, process traceability, and effective WIP control.',
      'It manages garment dispatch to washing operations and the receipt of wash-completed garments, supports digital quality inspections and garment status updates, and facilitates the transfer of quality-accepted garments to the finishing process.',
      'This ensures end-to-end garment traceability, quality compliance, real-time WIP visibility, and seamless workflow coordination between production processes.',
    ],
    images: [washingOverview],
  },
  {
    id: 'finishing',
    number: 16,
    lines: ['FINISHING'],
    fullName: 'Garment Washing Production Tracking & Monitoring',
    url: '#finishing',
    icon: Shirt,
    description: [
      'The Finishing Process is designed to manage and monitor garment finishing operations before packing, including thread trimming, accessory attachment (if required), pressing/ironing, stain removal, garment appearance checks according to the allocated style production routing , and quality inspection.',
      'The system also manages the transfer of completed, quality-approved garments to the Packing & Finished Goods Warehouse, ensuring end-to-end production traceability, quality compliance, and efficient finishing and packing operations.',
    ],
    images: [finishingOverview],

  },
  {
    id: 'shipment',
    number: 17,
    lines: ['SHIPMENT', 'PLANNING'],
    fullName: 'Shipment Planning & Control',
    url: '#shipment',
    icon: PackageCheck,
    description: [
      'A comprehensive shipment planning solution designed to streamline and control the shipment preparation process, from sales order PO management to shipment scheduling and readiness coordination. The system facilitates shipment PO generation, pre-packing slip management, and shipment scheduling to ensure accurate order allocation and effective shipment planning.',
      'It also provides shipment readiness monitoring and coordination, enabling teams to track shipment progress, manage delivery commitments, and ensure timely dispatch. This ensures end-to-end shipment visibility, better coordination between sales and warehouse operations, and improved control over customer order fulfilment.',
    ],
    features: [
      'Shipment PO Management',
      'Pre-Packing Slips Management',
      'Shipment Readiness Monitoring Console.',
    ],
    workflowTitle: 'Workflow',
    workflowImage: shipmentPlanningOverview,
    keyBenefits: [
  {
    icon: ClipboardList,
    title: 'Consolidated Order & Shipment Visibility',
    description:
      'Provides a unified view of customer order POs and shipment requirements for effective monitoring and control.',
  },
  {
    icon: FilePlus2,
    title: 'Streamlined Shipment PO Generation',
    description:
      'Simplifies shipment PO creation based on confirmed customer delivery requirements.',
  },
  {
    icon: PackageCheck,
    title: 'Pre-Packing Slip Management',
    description:
      'Facilitates pre-packing slip generation and management to ensure accurate shipment preparation.',
  },
  {
    icon: Truck,
    title: 'Shipment Scheduling & Delivery Tracking',
    description:
      'Enables efficient shipment scheduling, progress monitoring, and delivery commitment tracking.',
  },
  {
    icon: Eye,
    title: 'Shipment Readiness & Dispatch Alerts',
    description:
      'Provides clear visibility into shipment readiness and highlights issues that may affect planned dispatch schedules.',
  },
  {
    icon: GitCompareArrows,
    title: 'Single-Line Process vs. Schedule Summary',
    description:
      'Delivers single-line summaries of order progress across production stages against planned shipment schedules.',
  },
  {
    icon: AlertTriangle,
    title: 'Early Delay & Risk Detection',
    description:
      'Easily identifies potential production delays and shipment risks for proactive intervention and timely corrective action.',
  },
  {
    icon: ShieldCheck,
    title: 'Stronger Coordination & On-Time Fulfillment',
    description:
      'Strengthens order monitoring, shipment coordination, and timely decision-making to meet customer delivery commitments.',
  },
]
    
  },
  {
    id: 'pick-pack',
    number: 18,
    lines: ['PICKING &', 'PACKING'],
    fullName: 'Order Picking & Packing Management',
    url: '#pick-and-pack',
    icon: Package,
    description:
      ['The system manages finished goods picking and packing operations based on predefined packing slips, supporting both mobile device and on-screen operations. It facilitates carton identification label generation with barcodes and QR codes to enable efficient transaction tracking, packing verification, and inventory movement control. This enhances operational efficiency, inventory accuracy, and end-to-end order fulfilment traceability.'],
    features: [
      'Pre-Packing Slip-Based Picking Instruction & Management',
      'Finished Goods Packing & Pack Content Management',
      'Pack (Carton/Hanger) Identification Label Generation with Barcode/QR Code',
      'Mobile PDA & Handheld Scanner Operations',
      'Packing Completion & Packing Slip Fulfilment Confirmation',
      'Finished Goods Inventory Pack Transaction Updates',
    ],
    workflowTitle: 'Workflow',
    workflowImage: pickingParkingOverview,
    keyBenefits: [
  {
    icon: ClipboardCheck,
    title:
      'Streamlines finished goods picking and packing operations based on predefined packing slips and customer order requirements.',
  },
  // {
  //   icon: ListChecks,
  //   title:
  //     'Improves picking accuracy through order-based picking instructions and quantity verification.',
  // },
  {
    icon: ScanBarcode,
    title:
      'Minimizes picking errors, quantity discrepancies, and incorrect item allocation through barcode and QR code scanning and verification.',
  },
  {
    icon: Boxes,
    title:
      'Enhances operational productivity, overall process control and efficiency.',
  },
  {
    icon: Tag,
    title:
      'Automates carton identification label generation and printing to improve carton identification and handling accuracy.',
  },
  {
    icon: Smartphone,
    title:
      'Enables efficient mobile operations using PDA devices and handheld barcode/QR code scanners.',
  },
  {
    icon: Activity,
    title:
      'Provides real-time visibility into picking and packing progress, order fulfilment status, and outstanding quantities.',
  },
  // {
  //   icon: TrendingUp,
  //   title:
  //     'Improves productivity, operational control, and order fulfilment accuracy.',
  // },
]
  },
  {
    id: 'fg-inventory',
    number: 19,
    lines: ['FG INVENTORY'],
    fullName: 'Finished Goods Inventory Management (FGIM)',
    url: '#fg-inventory',
    icon: Globe,
    description:
      'Manage international buyer dispatch schedules, logistics agent coordination, commercial delivery notes, and retail distributor fulfillment.',
    features: [
      'Finished Goods Receiving & Inbound Acknowledgement',
      'Pre-Final & Final Quality Audit Management',
      'FG Stock Management & Inventory Control',
      'FG Warehouse Layout & Storage Area Management',
      'FG Bin Location & Put-Away Management',
      'FG Stock Transfer, Relocation & Adjustment Management',
      'FG Lot/Batch Management & Traceability',
      'FG Stock Packing Slip Reservation & Order Allocation',
      'FG Inventory Status & Availability Management',
      'Smart PDA-Based Operations Management ',
      'Real-Time FG Stock Monitoring & Inventory Reconciliation',
      'FG Inventory Reporting, Analytics & Dashboards',
    ],
    workflowTitle: 'Workflow Management',
    workflowSteps: [
      {
        step: 1,
        title: 'Customer Order Entry',
      },
      {
        step: 2,
        title: 'Order Validation & Approval',
      },
      {
        step: 3,
        title: 'Order Change Management',
      },
      {
        step: 4,
        title: 'Order Scheduling',
      },
      {
        step: 5,
        title: 'Order Release & Stock Allocation',
      },
    ],
    workflowImage: finishGoodOverview,
    keyBenefits: [
  {
    icon: Eye,
    title:
      'Provides real-time visibility into finished goods stock levels, availability, and warehouse inventory status.',
  },
  {
    icon: QrCode,
    title:
      'Improves inventory accuracy through barcode/QR code identification and automated stock tracking.',
  },
  {
    icon: Grid,
    title:
      'Optimizes warehouse space utilization through structured storage allocation and intelligent put-away operations.',
  },
  {
    icon: GitBranch,
    title:
      'Ensures end-to-end finished goods traceability from production completion to warehouse storage and dispatch.',
  },
  {
    icon: Smartphone,
    title:
      'Enhances warehouse productivity through mobile PDA operations and automated inventory transactions.',
  },
  {
    icon: Plug,
    title:
      'Enables seamless integration with third-party applications and enterprise systems.',
  },
  {
    icon: AlertCircle,
    title:
      'Supports early identification of stock discrepancies, inventory ageing, and storage issues.',
  },
  {
    icon: ClipboardCheck,
    title:
      'Maintains accurate inventory records and quality information to support audits and compliance.',
  },
]
    
  },
  {
    id: 'dispatch-shipping',
    number: 20,
    lines: ['FG DISPATCH', '& SHIPPING'],
    fullName: 'Finished Goods (FG) Dispatch & Shipment Management',
    url: '#dispatch-shipping',
    icon: FileText,
    description: [
      'The system provides an integrated platform to manage and control finished goods dispatch and shipment activities, ensuring accurate order fulfilment and timely shipment processing. It also facilitates shipping documentation management and commercial invoice generation for maintaining proper documentation and accurate shipment records.',
    ],
    textCards: [
      {
        title: 'Pre-Shipment Packing Slip Preparation',
        // image: 'https://picsum.photos/seed/fg-step-1/200/140',
        image: dispatchShipping1,
        description: 'Create packing slips for upcoming shipments.',
      },
      {
        title: 'FG Allocation & Availability Verification',
        image: dispatchShipping2,
        // image: 'https://picsum.photos/seed/fg-step-2/200/140',        
        description: 'Confirm FG availability and allocate stock.',
      },
      {
        title: 'Packing Slip Finalization & Shipment Verification',
        image: dispatchShipping3,
        // image: 'https://picsum.photos/seed/fg-step-3/200/140',        
        description: 'Finalize packing slips and verify shipment details.',
      },
      {
        title: 'Shipment Loading & Quantity Confirmation',
        image: dispatchShipping4,
        // image: 'https://picsum.photos/seed/fg-step-4/200/140',        
        description: 'Load goods and confirm shipped quantities.',
      },
      {
        title: 'Shipment Completion & Dispatch Confirmation',
        image: dispatchShipping5,
        // image: 'https://picsum.photos/seed/fg-step-5/200/140',        
        description: 'Confirm shipment and update dispatch status.',
      },
      {
        title: 'FG Inventory Update',
        image: dispatchShipping6,
        // image: 'https://picsum.photos/seed/fg-step-6/200/140',        
        description: 'Update FG inventory based on actual shipped quantities.',
      },
      {
        title: 'Shipping Documentation Management',
        image: dispatchShipping7,
        // image: 'https://picsum.photos/seed/fg-step-7/200/140',        
        description: 'Prepare and manage shipping documents (e.g. B/L, C/O).',
      },
      {
        title: 'Commercial Invoice Generation',
        image: dispatchShipping8,
        // image: 'https://picsum.photos/seed/fg-step-8/200/140',        
        description: 'Generate commercial invoice for the shipment.',
      },
    ],
    keyBenefits: [
      { title: 'Accurate Dispatch' },
      { title: 'Inventory Accuracy' },
      { title: 'Full Traceability' },
      { title: 'Operational Efficiency' },
    ],
  },
  {
    id: 'management-accounting',
    number: 21,
    lines: ['MANAGEMENT', 'ACCOUNTING'],
    fullName: 'Management Accounting & Financial Reporting',
    url: '#management-accounting',
    icon: Landmark,
    description:
      [
        'The system facilitates consolidated financial reporting, operational cost analysis, profitability monitoring, and budget management through analytical dashboards and performance insights. It strengthens financial control, optimizes resource utilization, and supports informed decision-making to improve overall business profitability.',
      ],
    listGroups: [
      {
        title: '1. Management Financial Reporting & Analysis',
        icon: FileText,
        items: [
          'Management Financial Reports',
          'Revenue & Expenditure Analysis',
          'Department-Wise & Business-Unit Financial Analysis',
          'Cost Centre-Wise Cost & Expense Analysis',
          'Factory-Wise Financial Performance Analysis',
          'Operational Expense Performance Monitoring',
          'Revenue & Profitability Trend Analysis',
          'Financial KPI Monitoring & Analysis',
          'Management Accounting Dashboards & Reports',
        ],
      },
      {
        title: '2. Operational Cost & Profitability Analysis',
        icon: BarChart3,
        items: [
          'Production Cost Performance Analysis',
          'Direct & Indirect Cost Analysis',
          'Manufacturing Overhead Analysis',
          'Labour Cost & Production Efficiency Analysis',
          'Factory-Wise Cost Performance Comparison',
          'Product, Style & Customer-Wise Profitability Analysis',
          'Cost Allocation & Distribution Analysis',
          'Factory-Wise Financial Performance Monitoring',
          'Departmental Financial Performance Analysis',
          'Management Performance Dashboards',
        ],
      },
    ],
  },
  {
    id: 'analytics-bi',
    number: 22,
    lines: ['ANALYTICS,', 'REPORTING & BI'],
    fullName: 'Integrated Business Intelligence, Operational Analytics & Performance Reporting – Overview',
    url: '#analytics-bi',
    icon: BarChart3,
    description:
      [
        'An integrated analytics and reporting solution that provides real-time visibility into business and operational performance through interactive dashboards, KPI monitoring, and analytical reports. It helps identify performance gaps, optimize resource utilization, and support informed decision-making for continuous business improvement.',
      ],

    features: [
      'Overall Order Performance Monitoring & Analytics',
      'Production Predictability Analysis',
      'Order & Shipment Performance Analytics',
      'Inventory & Warehouse Analytics',
      'Quality Performance Analytics',
      'Factory & Department-Wise Performance Analysis',
      'Management Information (MI) Reporting',
      'Interactive Dashboards & Data Visualization',
      'KPI Monitoring & Performance Reports',
      'Business Intelligence & Decision Support',
    ],
    workflowTitle: 'Workflow',
    workflowImage: analyticsBIOverview,
    images: [
      analyticsBI1,
      analyticsBI2,
      analyticsBI3,
      analyticsBI4,
      analyticsBI5,
      analyticsBI6,
      analyticsBI7,
      analyticsBI8,
      analyticsBI9,
    ],
  },
]
