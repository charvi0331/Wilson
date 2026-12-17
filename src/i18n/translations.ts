export type AppLanguage = 'en' | 'kn';

export interface TranslationDictionary {
  brandName: string;
  nav: {
    overview: string;
    overviewShort: string;
    bookService: string;
    bookServiceShort: string;
    dashboard: string;
    dashboardShort: string;
    trackOrder: string;
    trackOrderShort: string;
    billing: string;
    billingShort: string;
    operator: string;
    newOrder: string;
    workspace: string;
    shopManagement: string;
    languageLabel: string;
    signInGoogle: string;
    signingIn: string;
    signOut: string;
    signInPrompt: string;
    shopOwnerAccess: string;
    footerTagline: string;
    rightsReserved: string;
  };
  overview: {
    kicker: string;
    heroTitle: string;
    heroBody: string;
    bookServiceBtn: string;
    createBillBtn: string;
    printingTitle: string;
    printingDesc: string;
    printingPrice: string;
    scanningTitle: string;
    scanningDesc: string;
    scanningPrice: string;
    transferTitle: string;
    transferDesc: string;
    transferPrice: string;
    govtTitle: string;
    govtDesc: string;
    govtPrice: string;
    govtSectionTitle: string;
    govtSectionSub: string;
    openBillingLink: string;
    panTitle: string;
    panDesc: string;
    panCta: string;
    incomeCasteTitle: string;
    incomeCasteDesc: string;
    incomeCasteCta: string;
    allGovtTitle: string;
    allGovtDesc: string;
    allGovtCta: string;
    rateCardTitle: string;
    rateCardSub: string;
    trackExistingLink: string;
    colService: string;
    colSpec: string;
    colRate: string;
    colAction: string;
    actionOrderPrint: string;
    actionBookScan: string;
    actionStartTransfer: string;
    actionApplyOnline: string;
    transferRowTitle: string;
    transferRowSpec: string;
    transferRowRate: string;
  };
  book: {
    title: string;
    subtitle: string;
    tabPrinting: string;
    tabScanning: string;
    tabTransfer: string;
    tabGovt: string;
    signInBannerBold: string;
    signInBannerText: string;
    printSpecHeading: string;
    paperPreset: string;
    numPages: string;
    numCopies: string;
    printSides: string;
    singleSided: string;
    doubleSided: string;
    bindingLamination: string;
    attachDoc: string;
    attachDocPlaceholder: string;
    browseFile: string;
    scanSpecHeading: string;
    scanMode: string;
    docPageCount: string;
    deliveryChannel: string;
    mergePdfLabel: string;
    transferSpecHeading: string;
    transferChannel: string;
    beneficiaryName: string;
    beneficiaryPlaceholder: string;
    maskedRef: string;
    maskedRefPlaceholder: string;
    maskedRefHint: string;
    transferAmount: string;
    govtSpecHeading: string;
    etaPrefix: string;
    govtGroupPan: string;
    govtGroupIncomeCaste: string;
    govtGroupAll: string;
    selectAppType: string;
    customPortalLabel: string;
    customPortalPlaceholder: string;
    applicantName: string;
    guardianName: string;
    guardianPlaceholder: string;
    docsChecklistTitle: string;
    docsPrivacyNote: string;
    priorityDeskLabel: string;
    laminatedCopyLabel: string;
    customerPrefsHeading: string;
    customerName: string;
    customerNamePlaceholder: string;
    phoneNumber: string;
    phonePlaceholder: string;
    paymentMethod: string;
    payAtPickup: string;
    payUpi: string;
    payCash: string;
    payCard: string;
    specialNotes: string;
    specialNotesPlaceholder: string;
    autoGenerateBill: string;
    estimateTitle: string;
    estimateSub: string;
    estimatedTotal: string;
    transferPrincipal: string;
    serviceFee: string;
    priorityFeeLabel: string;
    laminatedFeeLabel: string;
    pdfMergeLabel: string;
    submittingBtn: string;
    submitWithBillBtn: string;
    submitOrderBtn: string;
    trackingHint: string;
    submittedTitle: string;
    submittedDesc: string;
    trackingCodeLabel: string;
    generatedBillLabel: string;
    notRequested: string;
    viewPrintInvoice: string;
    trackLiveStatus: string;
    placeAnotherOrder: string;
  };
  dashboard: {
    title: string;
    signInDesc: string;
    addPhone: string;
    phonePrefix: string;
    save: string;
    saving: string;
    cancel: string;
    newOrderBtn: string;
    totalOrders: string;
    activeJobs: string;
    totalValue: string;
    pendingBalance: string;
    filterAll: string;
    filterActive: string;
    filterCompleted: string;
    filterCancelled: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyFilteredTitle: string;
    emptyDesc: string;
    emptyFilteredDesc: string;
    bookFirstCta: string;
    colTracking: string;
    colService: string;
    colDetails: string;
    colStatus: string;
    colAmount: string;
    colActions: string;
    actionTrack: string;
    actionInvoice: string;
    actionCreateBill: string;
    actionCancel: string;
    actionCancelling: string;
  };
  tracking: {
    title: string;
    subtitle: string;
    signInDesc: string;
    searchPlaceholder: string;
    yourOrders: string;
    foundSuffix: string;
    noOrders: string;
    selectOrderHint: string;
    orderTotal: string;
    cancelledTitle: string;
    cancelledDesc: string;
    timelineTitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    stageDone: string;
    stageCurrent: string;
    stageUpcoming: string;
    customerNote: string;
    noCustomerNote: string;
    counterRemark: string;
    awaitingOperator: string;
    viewPrintBill: string;
    generateBillBtn: string;
  };
  billing: {
    title: string;
    subtitle: string;
    signInBannerBold: string;
    signInBannerText: string;
    createHeading: string;
    linkOrderLabel: string;
    standaloneOption: string;
    customerNameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    quickPresetsLabel: string;
    addCustomLine: string;
    colDescription: string;
    colCategory: string;
    colQty: string;
    colRate: string;
    colAmount: string;
    catPrinting: string;
    catScanning: string;
    catTransfer: string;
    catGovt: string;
    catBinding: string;
    catOther: string;
    gstLabel: string;
    gstZero: string;
    discountLabel: string;
    paymentMethodLabel: string;
    paymentStatusLabel: string;
    remarksLabel: string;
    remarksPlaceholder: string;
    subtotal: string;
    discount: string;
    gstPrefix: string;
    totalBillAmount: string;
    generatingBtn: string;
    saveGenerateBtn: string;
    createdSuccessPrefix: string;
    createdSuccessSuffix: string;
    savedHeading: string;
    savedSub: string;
    searchPlaceholder: string;
    emptySignedIn: string;
    emptySignedOut: string;
    colInvoiceNo: string;
    colCustomer: string;
    colIssued: string;
    colPayment: string;
    colTotal: string;
    colActions: string;
    markPaid: string;
    viewPrint: string;
  };
  invoiceModal: {
    markPaid: string;
    voidBtn: string;
    csvBtn: string;
    printPdfBtn: string;
    taxInvoiceLabel: string;
    issuedPrefix: string;
    orderRefPrefix: string;
    billedTo: string;
    settlementDetails: string;
    statusPrefix: string;
    methodPrefix: string;
    colDesc: string;
    colQty: string;
    colRate: string;
    colAmount: string;
    loadingItems: string;
    noItems: string;
    notesTerms: string;
    defaultTerms: string;
    subtotal: string;
    discount: string;
    grandTotal: string;
    footerNote: string;
    signatory: string;
  };
  operator: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    emptyQueue: string;
    orderStatus: string;
    payment: string;
    counterRemark: string;
    remarkPlaceholder: string;
    saveNote: string;
    viewBill: string;
    createBill: string;
  };
  statuses: {
    received: string;
    processing: string;
    ready: string;
    completed: string;
    cancelled: string;
    paid: string;
    unpaid: string;
    partial: string;
    void: string;
  };
  services: {
    printing: string;
    scanning: string;
    money_transfer: string;
    govt_services: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationDictionary> = {
  en: {
    brandName: 'Charvi Cyber Center',
    nav: {
      overview: 'Overview',
      overviewShort: 'Overview',
      bookService: 'Book Service',
      bookServiceShort: 'Book Service',
      dashboard: 'Customer Dashboard',
      dashboardShort: 'Dashboard',
      trackOrder: 'Order Tracking',
      trackOrderShort: 'Track Order',
      billing: 'Bills & Invoices',
      billingShort: 'Billing',
      operator: 'Shop Counter Desk',
      newOrder: 'New Order',
      workspace: 'Workspace',
      shopManagement: 'Shop Management',
      languageLabel: 'Language',
      signInGoogle: 'Sign in with Google',
      signingIn: 'Signing in...',
      signOut: 'Sign Out',
      signInPrompt: 'Sign in to track orders, save invoices, and manage services.',
      shopOwnerAccess: 'Shop Owner Access',
      footerTagline: 'Online Printing · Scanning · Money Transfer · PAN & Govt Services · Billing',
      rightsReserved: 'All rights reserved.',
    },
    overview: {
      kicker: 'Charvi Cyber Center · Print, Scan, Remittance & e-Governance Desk',
      heroTitle: 'Citizen documents, printing, scanning, and money transfers at one counter.',
      heroBody:
        'Apply online for PAN Card (₹350), Aadhar Update (₹350), Caste & Income Certificate (₹900), SSP Scholarship (₹200), Online Job Forms (₹200), Ration e-KYC (₹100), Birth Reprint (₹250), Voter ID (₹250), and Police Verification (₹1,000) with live order tracking and GST-ready billing.',
      bookServiceBtn: 'Book a Service',
      createBillBtn: 'Create Bill & Invoice',
      printingTitle: 'Online Printing',
      printingDesc: 'A4/A3 laser B&W and color, glossy 4x6 photos, spiral binding, and thermal lamination.',
      printingPrice: 'From ₹2 / pg',
      scanningTitle: 'Document Scanning',
      scanningDesc: '300–600 DPI PDF archival scans, searchable OCR documents, and dual-side ID cards.',
      scanningPrice: 'From ₹5 / pg',
      transferTitle: 'Money Transfer',
      transferDesc: '24x7 IMPS & NEFT bank transfers, UPI cash-to-account payouts, and utility bill payments.',
      transferPrice: 'Fee ₹5 – ₹20+',
      govtTitle: 'Govt & Citizen Services',
      govtDesc: 'PAN Card, Voter ID, Aadhar Update, Caste & Income, SSP, Job Apply, Ration e-KYC & PCC.',
      govtPrice: '₹100 – ₹1,000',
      govtSectionTitle: 'Online Government & Citizen Services Directory',
      govtSectionSub: 'Select any service below to view required documents and submit your order directly',
      openBillingLink: 'Open Bill & Invoice Studio →',
      panTitle: 'PAN Card Apply',
      panDesc: 'New PAN (Form 49A), name/DOB correction, and lost PAN card reprint with e-PAN copy.',
      panCta: 'Apply for PAN Card →',
      incomeCasteTitle: 'Caste & Income Certificate',
      incomeCasteDesc: 'Caste & Income Certificate, Domicile/Residence, and EWS / Non-Creamy Layer.',
      incomeCasteCta: 'Apply for Certificate →',
      allGovtTitle: 'All Govt Services Apply',
      allGovtDesc: 'Voter ID, Aadhar Update, SSP Apply, Online Job Application, Ration e-KYC, Birth Reprint & PCC.',
      allGovtCta: 'Apply Online Now →',
      rateCardTitle: 'Complete Shop Rate Card',
      rateCardSub: 'Standard counter pricing across printing, scanning, remittance, and all citizen services',
      trackExistingLink: 'Track an Existing Order →',
      colService: 'Service',
      colSpec: 'Specification',
      colRate: 'Standard Rate',
      colAction: 'Action',
      actionOrderPrint: 'Order Print',
      actionBookScan: 'Book Scan',
      actionStartTransfer: 'Start Transfer',
      actionApplyOnline: 'Apply Online',
      transferRowTitle: 'Domestic Money Transfer (IMPS / NEFT / UPI)',
      transferRowSpec: 'Tiered Fee · Up to ₹1,000 (₹10) · ₹1,001–₹5,000 (₹20)',
      transferRowRate: '₹10.00+ fee',
    },
    book: {
      title: 'Book a Service',
      subtitle: 'Printing, scanning, money transfer, PAN card, income/caste certificates, and government portal applications.',
      tabPrinting: 'Printing',
      tabScanning: 'Scanning',
      tabTransfer: 'Money Transfer',
      tabGovt: 'Govt Services',
      signInBannerBold: 'Sign in required to submit orders:',
      signInBannerText: 'Preview rates freely below, then sign in with Google to save your order and invoice to your dashboard.',
      printSpecHeading: 'Online Printing Specifications',
      paperPreset: 'Paper & Color Preset',
      numPages: 'Number of Pages',
      numCopies: 'Number of Copies',
      printSides: 'Print Sides',
      singleSided: 'Single-Sided',
      doubleSided: 'Double-Sided (-15%)',
      bindingLamination: 'Binding & Lamination',
      attachDoc: 'Attach Document Reference (Optional)',
      attachDocPlaceholder: 'Select PDF, DOCX, or image file to attach filename metadata',
      browseFile: 'Browse File',
      scanSpecHeading: 'Document Scanning Specifications',
      scanMode: 'Scan Mode & Resolution',
      docPageCount: 'Document Page Count',
      deliveryChannel: 'Digital Delivery Channel',
      mergePdfLabel: 'Merge all scanned pages into a single bookmarked PDF (+₹5 for multi-page documents)',
      transferSpecHeading: 'Money Transfer & Remittance Request',
      transferChannel: 'Transfer Channel',
      beneficiaryName: 'Beneficiary / Payee Name',
      beneficiaryPlaceholder: 'e.g. Rajesh Kumar',
      maskedRef: 'Masked Account Suffix / UPI Handle',
      maskedRefPlaceholder: 'e.g. XXXX-4821 or name@upi',
      maskedRefHint: 'Enter only the last 4 digits or UPI handle; full bank details are verified in person at the desk.',
      transferAmount: 'Transfer Amount (₹ INR)',
      govtSpecHeading: 'Online Government & Citizen Service Application',
      etaPrefix: 'ETA:',
      govtGroupPan: 'PAN Card Apply',
      govtGroupIncomeCaste: 'Income & Caste Apply',
      govtGroupAll: 'All Govt Services',
      selectAppType: 'Select Application Type',
      customPortalLabel: 'Specify Government Portal / Form Name',
      customPortalPlaceholder: 'e.g. Birth Certificate, Senior Citizen Card, PM Kisan e-KYC',
      applicantName: 'Applicant Full Name (as per Aadhaar)',
      guardianName: "Father's / Mother's / Guardian Name",
      guardianPlaceholder: 'Printed on certificate / PAN form',
      docsChecklistTitle: 'Required Documents Checklist (Verify originals at counter or WhatsApp/Email)',
      docsPrivacyNote: 'Do not enter full Aadhaar or PAN numbers in notes; our desk operator verifies documents securely in person.',
      priorityDeskLabel: 'Priority / Tatkal Desk Filing & Same-Day Acknowledgement (+₹40)',
      laminatedCopyLabel: 'Printed & Laminated Certificate / Acknowledgement Copy (+₹30)',
      customerPrefsHeading: 'Customer & Payment Preferences',
      customerName: 'Customer Name',
      customerNamePlaceholder: 'Full name',
      phoneNumber: 'Phone Number',
      phonePlaceholder: '10-digit mobile',
      paymentMethod: 'Payment Method',
      payAtPickup: 'Pay at Counter Pickup',
      payUpi: 'UPI QR at Counter',
      payCash: 'Cash at Counter',
      payCard: 'Debit / Credit Card',
      specialNotes: 'Special Instructions (Optional)',
      specialNotesPlaceholder: 'Page range, urgent pickup time, or counter instructions...',
      autoGenerateBill: 'Automatically generate an itemized Bill & Invoice upon submission',
      estimateTitle: 'Order Estimate',
      estimateSub: 'Live rate card calculation',
      estimatedTotal: 'Estimated Total',
      transferPrincipal: 'Transfer Principal',
      serviceFee: 'Service Fee',
      priorityFeeLabel: 'Priority / Tatkal Desk',
      laminatedFeeLabel: 'Printed & Laminated Copy',
      pdfMergeLabel: 'PDF Merge & Indexing',
      submittingBtn: 'Submitting Order...',
      submitWithBillBtn: 'Submit Order & Generate Bill',
      submitOrderBtn: 'Submit Service Order',
      trackingHint: 'Orders receive a live tracking code (CCC-XXXXXX) visible in your Customer Dashboard.',
      submittedTitle: 'Service Order Submitted',
      submittedDesc: 'Your request is queued at Charvi Cyber Center and synced to your Customer Dashboard.',
      trackingCodeLabel: 'Order Tracking Code',
      generatedBillLabel: 'Generated Bill / Invoice',
      notRequested: 'Not requested',
      viewPrintInvoice: 'View & Print Invoice',
      trackLiveStatus: 'Track Live Status',
      placeAnotherOrder: 'Place Another Order',
    },
    dashboard: {
      title: 'Customer Dashboard',
      signInDesc: 'Sign in with your Google account to view your printing, scanning, money transfer, and government service orders, track live updates, and download itemized bills.',
      addPhone: 'Add Phone Number',
      phonePrefix: 'Phone:',
      save: 'Save',
      saving: 'Saving...',
      cancel: 'Cancel',
      newOrderBtn: 'New Service Order',
      totalOrders: 'Total Orders',
      activeJobs: 'Active / In-Progress',
      totalValue: 'Total Order Value',
      pendingBalance: 'Pending Invoice Balance',
      filterAll: 'All Orders',
      filterActive: 'Active',
      filterCompleted: 'Completed',
      filterCancelled: 'Cancelled',
      searchPlaceholder: 'Search code CCC- or service...',
      emptyTitle: 'No service orders yet',
      emptyFilteredTitle: 'No orders match your active filter',
      emptyDesc: 'Place your first service order to track its progress and generate an itemized bill.',
      emptyFilteredDesc: 'Try switching the status tab or clearing your search query.',
      bookFirstCta: 'Book First Service',
      colTracking: 'Tracking Code',
      colService: 'Service',
      colDetails: 'Details',
      colStatus: 'Status',
      colAmount: 'Amount',
      colActions: 'Actions',
      actionTrack: 'Track',
      actionInvoice: 'Invoice',
      actionCreateBill: 'Create Bill',
      actionCancel: 'Cancel',
      actionCancelling: 'Cancelling...',
    },
    tracking: {
      title: 'Live Order Tracking',
      subtitle: 'Search by tracking code (CCC-XXXXXX) or select any order below.',
      signInDesc: 'Sign in with Google to track live service milestones for your orders.',
      searchPlaceholder: 'Enter tracking code CCC-...',
      yourOrders: 'Your Orders',
      foundSuffix: 'found',
      noOrders: 'No matching orders found.',
      selectOrderHint: 'Select an order from the list to inspect its real-time progress.',
      orderTotal: 'Order Total',
      cancelledTitle: 'Order Cancelled',
      cancelledDesc: 'This request was cancelled before processing started.',
      timelineTitle: 'Live Progress Timeline',
      step1Title: '01. Order Received',
      step1Desc: 'Queued at Charvi Cyber Center counter',
      step2Title: '02. In Progress',
      step2Desc: 'Processing at desk / portal submission',
      step3Title: '03. Ready for Pickup',
      step3Desc: 'Completed and ready for collection or receipt',
      step4Title: '04. Completed & Settled',
      step4Desc: 'Delivered and payment finalized',
      stageDone: 'Done',
      stageCurrent: 'Current Stage',
      stageUpcoming: 'Upcoming',
      customerNote: 'Customer Note',
      noCustomerNote: 'No customer notes provided.',
      counterRemark: 'Counter Desk Remarks',
      awaitingOperator: 'Awaiting operator update.',
      viewPrintBill: 'View & Print Bill / Invoice',
      generateBillBtn: 'Generate Bill for Order',
    },
    billing: {
      title: 'Bill & Invoice Studio',
      subtitle: 'Create itemized service bills with optional GST, link to counter orders, and print or export PDF invoices.',
      signInBannerBold: 'Sign in to save & manage bills:',
      signInBannerText: 'Calculate totals below, then sign in with Google to generate official persisted invoices.',
      createHeading: 'Create New Bill / Invoice',
      linkOrderLabel: 'Link Order:',
      standaloneOption: 'Standalone / Counter Bill',
      customerNameLabel: 'Customer / Walk-In Name',
      phoneLabel: 'Phone Number',
      emailLabel: 'Email (Optional)',
      quickPresetsLabel: 'Quick-Add Service Presets',
      addCustomLine: 'Add Custom Line Item',
      colDescription: 'Description',
      colCategory: 'Category',
      colQty: 'Qty',
      colRate: 'Rate (₹)',
      colAmount: 'Amount',
      catPrinting: 'Printing',
      catScanning: 'Scanning',
      catTransfer: 'Money Transfer',
      catGovt: 'Govt Services',
      catBinding: 'Binding',
      catOther: 'Other',
      gstLabel: 'GST / Tax Rate',
      gstZero: '0% (Standard Service Receipt)',
      discountLabel: 'Discount (₹)',
      paymentMethodLabel: 'Payment Method',
      paymentStatusLabel: 'Payment Status',
      remarksLabel: 'Invoice Remarks (Optional)',
      remarksPlaceholder: 'Thank you note, UPI ref, or pickup window',
      subtotal: 'Subtotal',
      discount: 'Discount',
      gstPrefix: 'GST',
      totalBillAmount: 'Total Bill Amount',
      generatingBtn: 'Generating Invoice...',
      saveGenerateBtn: 'Save & Generate Invoice',
      createdSuccessPrefix: 'Invoice',
      createdSuccessSuffix: 'created. Click View / Print below.',
      savedHeading: 'Saved Bills & Invoices',
      savedSub: 'Click View / Print on any invoice to export PDF or CSV',
      searchPlaceholder: 'Search INV- or customer...',
      emptySignedIn: 'No invoices generated yet. Use the form above to create your first bill.',
      emptySignedOut: 'Sign in with Google to view your saved bills and invoices.',
      colInvoiceNo: 'Invoice #',
      colCustomer: 'Customer',
      colIssued: 'Issued',
      colPayment: 'Payment',
      colTotal: 'Total',
      colActions: 'Actions',
      markPaid: 'Mark Paid',
      viewPrint: 'View / Print',
    },
    invoiceModal: {
      markPaid: 'Mark Paid',
      voidBtn: 'Void',
      csvBtn: 'CSV',
      printPdfBtn: 'Print / Save PDF',
      taxInvoiceLabel: 'TAX INVOICE / BILL',
      issuedPrefix: 'Issued:',
      orderRefPrefix: 'Order Ref:',
      billedTo: 'Billed To',
      settlementDetails: 'Settlement Details',
      statusPrefix: 'Status:',
      methodPrefix: 'Method:',
      colDesc: 'Service Description',
      colQty: 'Qty',
      colRate: 'Rate',
      colAmount: 'Amount',
      loadingItems: 'Loading itemized bill rows...',
      noItems: 'No line items recorded.',
      notesTerms: 'Notes & Terms',
      defaultTerms: 'Thank you for choosing Charvi Cyber Center. Please retain this invoice for document pickup or reference.',
      subtotal: 'Subtotal',
      discount: 'Discount',
      grandTotal: 'Grand Total',
      footerNote: 'Computer-generated invoice · Charvi Cyber Center',
      signatory: 'Authorized Counter Signatory',
    },
    operator: {
      title: 'Shop Counter Desk',
      subtitle: 'Update order progress, verify payments, record counter notes, and issue bills for all customers.',
      searchPlaceholder: 'Search customer or CCC-...',
      emptyQueue: 'No orders in this queue.',
      orderStatus: 'Order Status',
      payment: 'Payment',
      counterRemark: 'Counter Desk Remark',
      remarkPlaceholder: 'e.g. Ready on shelf B / UTR ref',
      saveNote: 'Save Note',
      viewBill: 'View Bill',
      createBill: 'Create Bill',
    },
    statuses: {
      received: 'Order Received',
      processing: 'In Progress',
      ready: 'Ready for Pickup',
      completed: 'Completed',
      cancelled: 'Cancelled',
      paid: 'Paid',
      unpaid: 'Unpaid',
      partial: 'Partial',
      void: 'Voided',
    },
    services: {
      printing: 'Printing',
      scanning: 'Scanning',
      money_transfer: 'Money Transfer',
      govt_services: 'Govt Service',
    },
  },
  kn: {
    brandName: 'ಚಾರ್‌ವಿ ಸೈಬರ್ ಸೆಂಟರ್',
    nav: {
      overview: 'ಮುಖಪುಟ',
      overviewShort: 'ಮುಖಪುಟ',
      bookService: 'ಸೇವೆ ಬುಕ್ ಮಾಡಿ',
      bookServiceShort: 'ಸೇವೆ ಬುಕಿಂಗ್',
      dashboard: 'ಗ್ರಾಹಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      dashboardShort: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      trackOrder: 'ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್',
      trackOrderShort: 'ಟ್ರ್ಯಾಕಿಂಗ್',
      billing: 'ಬಿಲ್ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್',
      billingShort: 'ಬಿಲ್ಲಿಂಗ್',
      operator: 'ಅಂಗಡಿ ಕೌಂಟರ್ ಡೆಸ್ಕ್',
      newOrder: 'ಹೊಸ ಆರ್ಡರ್',
      workspace: 'ಕಾರ್ಯಕ್ಷೇತ್ರ',
      shopManagement: 'ಅಂಗಡಿ ನಿರ್ವಹಣೆ',
      languageLabel: 'ಭಾಷೆ / Language',
      signInGoogle: 'ಗೂಗಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್',
      signingIn: 'ಸೈನ್ ಇನ್ ಆಗುತ್ತಿದೆ...',
      signOut: 'ಸೈನ್ ಔಟ್',
      signInPrompt: 'ಆರ್ಡರ್‌ಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ಮತ್ತು ಬಿಲ್‌ಗಳನ್ನು ಉಳಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      shopOwnerAccess: 'ಅಂಗಡಿ ಮಾಲೀಕರ ಪ್ರವೇಶ',
      footerTagline: 'ಆನ್‌ಲೈನ್ ಪ್ರಿಂಟಿಂಗ್ · ಸ್ಕ್ಯಾನಿಂಗ್ · ಹಣ ವರ್ಗಾವಣೆ · ಪ್ಯಾನ್ ಮತ್ತು ಸರ್ಕಾರಿ ಸೇವೆಗಳು · ಬಿಲ್ಲಿಂಗ್',
      rightsReserved: 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
    },
    overview: {
      kicker: 'ಚಾರ್‌ವಿ ಸೈಬರ್ ಸೆಂಟರ್ · ಪ್ರಿಂಟ್, ಸ್ಕ್ಯಾನ್, ಹಣ ವರ್ಗಾವಣೆ ಮತ್ತು ಇ-ಆಡಳಿತ ಕೇಂದ್ರ',
      heroTitle: 'ನಾಗರಿಕ ದಾಖಲೆಗಳು, ಪ್ರಿಂಟಿಂಗ್, ಸ್ಕ್ಯಾನಿಂಗ್ ಮತ್ತು ಹಣ ವರ್ಗಾವಣೆ ಒಂದೇ ಕೇಂದ್ರದಲ್ಲಿ.',
      heroBody:
        'ಪ್ಯಾನ್ ಕಾರ್ಡ್ (₹350), ಆಧಾರ್ ಅಪ್‌ಡೇಟ್ (₹350), ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (₹900), SSP ವಿದ್ಯಾರ್ಥಿವೇತನ (₹200), ಆನ್‌ಲೈನ್ ಉದ್ಯೋಗ ಅರ್ಜಿ (₹200), ರೇಷನ್ e-KYC (₹100), ಜನನ ಪ್ರಮಾಣಪತ್ರ (₹250), ವೋಟರ್ ಐಡಿ (₹250) ಮತ್ತು ಪೊಲೀಸ್ ಪರಿಶೀಲನೆ (₹1,000) ಅರ್ಜಿಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಿ.',
      bookServiceBtn: 'ಸೇವೆ ಬುಕ್ ಮಾಡಿ',
      createBillBtn: 'ಬಿಲ್ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್ ರಚಿಸಿ',
      printingTitle: 'ಆನ್‌ಲೈನ್ ಪ್ರಿಂಟಿಂಗ್',
      printingDesc: 'A4/A3 ಲೇಸರ್ ಕಪ್ಪು-ಬಿಳುಪು ಮತ್ತು ಬಣ್ಣದ ಪ್ರಿಂಟ್, 4x6 ಫೋಟೋ, ಸ್ಪೈರಲ್ ಬೈಂಡಿಂಗ್ ಮತ್ತು ಲ್ಯಾಮಿನೇಷನ್.',
      printingPrice: '₹2 ರಿಂದ / ಪುಟ',
      scanningTitle: 'ದಾಖಲೆ ಸ್ಕ್ಯಾನಿಂಗ್',
      scanningDesc: '300–600 DPI ಪಿಡಿಎಫ್ ಸ್ಕ್ಯಾನ್, OCR ದಾಖಲೆಗಳು ಮತ್ತು ಐಡಿ ಕಾರ್ಡ್ ಎರಡೂ ಬದಿ ಸ್ಕ್ಯಾನ್.',
      scanningPrice: '₹5 ರಿಂದ / ಪುಟ',
      transferTitle: 'ಹಣ ವರ್ಗಾವಣೆ',
      transferDesc: '24x7 IMPS ಮತ್ತು NEFT ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ, UPI ಪಾವತಿ ಹಾಗೂ ವಿದ್ಯುತ್/ಮೊಬೈಲ್ ಬಿಲ್ ಪಾವತಿ.',
      transferPrice: 'ಶುಲ್ಕ ₹5 – ₹20+',
      govtTitle: 'ಸರ್ಕಾರಿ ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳು',
      govtDesc: 'ಪ್ಯಾನ್, ವೋಟರ್ ಐಡಿ, ಆಧಾರ್ ಅಪ್‌ಡೇಟ್, ಜಾತಿ-ಆದಾಯ, SSP, ಉದ್ಯೋಗ ಅರ್ಜಿ, ರೇಷನ್ e-KYC, PCC.',
      govtPrice: '₹100 – ₹1,000',
      govtSectionTitle: 'ಆನ್‌ಲೈನ್ ಸರ್ಕಾರಿ ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳ ಪಟ್ಟಿ',
      govtSectionSub: 'ದಾಖಲೆಗಳ ಪಟ್ಟಿಯನ್ನು ನೋಡಲು ಮತ್ತು ಆರ್ಡರ್ ಸಲ್ಲಿಸಲು ಕೆಳಗಿನ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      openBillingLink: 'ಬಿಲ್ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್ ಸ್ಟುಡಿಯೋ ತೆರೆಯಿರಿ →',
      panTitle: 'ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಅರ್ಜಿ',
      panDesc: 'ಹೊಸ ಪ್ಯಾನ್ (ಫಾರ್ಮ್ 49A), ಹೆಸರು/ಜನ್ಮ ದಿನಾಂಕ ತಿದ್ದುಪಡಿ ಮತ್ತು ಕಳೆದುಹೋದ ಪ್ಯಾನ್ ರೀಪ್ರಿಂಟ್.',
      panCta: 'ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ →',
      incomeCasteTitle: 'ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
      incomeCasteDesc: 'ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ, ವಾಸಸ್ಥಳ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು EWS / NCL ಅರ್ಜಿ.',
      incomeCasteCta: 'ಪ್ರಮಾಣಪತ್ರಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ →',
      allGovtTitle: 'ಎಲ್ಲಾ ಸರ್ಕಾರಿ ಸೇವೆಗಳು',
      allGovtDesc: 'ವೋಟರ್ ಐಡಿ, ಆಧಾರ್ ಅಪ್‌ಡೇಟ್, SSP, ಉದ್ಯೋಗ ಅರ್ಜಿ, ರೇಷನ್ e-KYC, ಜನನ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು PCC.',
      allGovtCta: 'ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ →',
      rateCardTitle: 'ಸಂಪೂರ್ಣ ಅಂಗಡಿ ದರ ಪಟ್ಟಿ',
      rateCardSub: 'ಪ್ರಿಂಟಿಂಗ್, ಸ್ಕ್ಯಾನಿಂಗ್, ಹಣ ವರ್ಗಾವಣೆ ಮತ್ತು ಎಲ್ಲಾ ಸರ್ಕಾರಿ ಸೇವೆಗಳ ಪ್ರಮಾಣಿತ ದರಗಳು',
      trackExistingLink: 'ಇರುವ ಆರ್ಡರ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ →',
      colService: 'ಸೇವೆ',
      colSpec: 'ವಿವರಗಳು',
      colRate: 'ಪ್ರಮಾಣಿತ ದರ',
      colAction: 'ಕ್ರಿಯೆ',
      actionOrderPrint: 'ಪ್ರಿಂಟ್ ಆರ್ಡರ್',
      actionBookScan: 'ಸ್ಕ್ಯಾನ್ ಬುಕ್',
      actionStartTransfer: 'ಹಣ ಕಳುಹಿಸಿ',
      actionApplyOnline: 'ಆನ್‌ಲೈನ್ ಅರ್ಜಿ',
      transferRowTitle: 'ದೇಶೀಯ ಹಣ ವರ್ಗಾವಣೆ (IMPS / NEFT / UPI)',
      transferRowSpec: 'ಶುಲ್ಕ · ₹1,000 ವರೆಗೆ (₹10) · ₹1,001–₹5,000 (₹20)',
      transferRowRate: '₹10.00+ ಶುಲ್ಕ',
    },
    book: {
      title: 'ಸೇವೆ ಬುಕ್ ಮಾಡಿ',
      subtitle: 'ಪ್ರಿಂಟಿಂಗ್, ಸ್ಕ್ಯಾನಿಂಗ್, ಹಣ ವರ್ಗಾವಣೆ, ಪ್ಯಾನ್ ಕಾರ್ಡ್, ಆದಾಯ/ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಸರ್ಕಾರಿ ಸೇವೆಗಳು.',
      tabPrinting: 'ಪ್ರಿಂಟಿಂಗ್',
      tabScanning: 'ಸ್ಕ್ಯಾನಿಂಗ್',
      tabTransfer: 'ಹಣ ವರ್ಗಾವಣೆ',
      tabGovt: 'ಸರ್ಕಾರಿ ಸೇವೆಗಳು',
      signInBannerBold: 'ಆರ್ಡರ್ ಸಲ್ಲಿಸಲು ಸೈನ್ ಇನ್ ಅಗತ್ಯವಿದೆ:',
      signInBannerText: 'ಕೆಳಗೆ ದರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ನಂತರ ನಿಮ್ಮ ಆರ್ಡರ್ ಮತ್ತು ಬಿಲ್ ಉಳಿಸಲು ಗೂಗಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      printSpecHeading: 'ಆನ್‌ಲೈನ್ ಪ್ರಿಂಟಿಂಗ್ ವಿವರಗಳು',
      paperPreset: 'ಪೇಪರ್ ಮತ್ತು ಬಣ್ಣದ ಆಯ್ಕೆ',
      numPages: 'ಪುಟಗಳ ಸಂಖ್ಯೆ',
      numCopies: 'ಪ್ರತಿಗಳ ಸಂಖ್ಯೆ',
      printSides: 'ಪ್ರಿಂಟ್ ಬದಿಗಳು',
      singleSided: 'ಒಂದು ಬದಿ (Single)',
      doubleSided: 'ಎರಡು ಬದಿ (-15%)',
      bindingLamination: 'ಬೈಂಡಿಂಗ್ ಮತ್ತು ಲ್ಯಾಮಿನೇಷನ್',
      attachDoc: 'ದಾಖಲೆ ಫೈಲ್ ಲಗತ್ತಿಸಿ (ಐಚ್ಛಿಕ)',
      attachDocPlaceholder: 'ಫೈಲ್ ಹೆಸರು ಸೇರಿಸಲು PDF, DOCX ಅಥವಾ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      browseFile: 'ಫೈಲ್ ಆಯ್ಕೆ',
      scanSpecHeading: 'ದಾಖಲೆ ಸ್ಕ್ಯಾನಿಂಗ್ ವಿವರಗಳು',
      scanMode: 'ಸ್ಕ್ಯಾನ್ ವಿಧಾನ ಮತ್ತು ರೆಸಲ್ಯೂಶನ್',
      docPageCount: 'ದಾಖಲೆ ಪುಟಗಳ ಸಂಖ್ಯೆ',
      deliveryChannel: 'ಡಿಜಿಟಲ್ ವಿತರಣಾ ವಿಧಾನ',
      mergePdfLabel: 'ಎಲ್ಲಾ ಸ್ಕ್ಯಾನ್ ಪುಟಗಳನ್ನು ಒಂದೇ PDF ಫೈಲ್‌ನಲ್ಲಿ ಸೇರಿಸಿ (+₹5)',
      transferSpecHeading: 'ಹಣ ವರ್ಗಾವಣೆ ವಿನಂತಿ',
      transferChannel: 'ವರ್ಗಾವಣೆ ವಿಧಾನ',
      beneficiaryName: 'ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು',
      beneficiaryPlaceholder: 'ಉದಾ. ರಾಜೇಶ್ ಕುಮಾರ್',
      maskedRef: 'ಖಾತೆ ಕೊನೆಯ 4 ಅಂಕೆ / UPI ಐಡಿ',
      maskedRefPlaceholder: 'ಉದಾ. XXXX-4821 ಅಥವಾ name@upi',
      maskedRefHint: 'ಕೊನೆಯ 4 ಅಂಕೆ ಅಥವಾ UPI ಐಡಿ ಮಾತ್ರ ನಮೂದಿಸಿ; ಪೂರ್ಣ ವಿವರಗಳನ್ನು ಕೌಂಟರ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.',
      transferAmount: 'ವರ್ಗಾವಣೆ ಮೊತ್ತ (₹ INR)',
      govtSpecHeading: 'ಆನ್‌ಲೈನ್ ಸರ್ಕಾರಿ ಮತ್ತು ನಾಗರಿಕ ಸೇವಾ ಅರ್ಜಿ',
      etaPrefix: 'ಸಮಯ:',
      govtGroupPan: 'ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಅರ್ಜಿ',
      govtGroupIncomeCaste: 'ಆದಾಯ ಮತ್ತು ಜಾತಿ ಅರ್ಜಿ',
      govtGroupAll: 'ಎಲ್ಲಾ ಸರ್ಕಾರಿ ಸೇವೆಗಳು',
      selectAppType: 'ಅರ್ಜಿಯ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ',
      customPortalLabel: 'ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ / ಫಾರ್ಮ್ ಹೆಸರು ನಮೂದಿಸಿ',
      customPortalPlaceholder: 'ಉದಾ. ಜನನ ಪ್ರಮಾಣಪತ್ರ, ಹಿರಿಯ ನಾಗರಿಕರ ಕಾರ್ಡ್, ಪಿಎಂ ಕಿಸಾನ್ e-KYC',
      applicantName: 'ಅರ್ಜಿದಾರರ ಪೂರ್ಣ ಹೆಸರು (ಆಧಾರ್ ಪ್ರಕಾರ)',
      guardianName: 'ತಂದೆ / ತಾಯಿ / ಪೋಷಕರ ಹೆಸರು',
      guardianPlaceholder: 'ಪ್ರಮಾಣಪತ್ರ / ಪ್ಯಾನ್ ಫಾರ್ಮ್‌ನಲ್ಲಿ ಮುದ್ರಿಸಲು',
      docsChecklistTitle: 'ಅಗತ್ಯ ದಾಖಲೆಗಳ ಪಟ್ಟಿ (ಕೌಂಟರ್‌ನಲ್ಲಿ ಮೂಲ ದಾಖಲೆಗಳನ್ನು ತೋರಿಸಿ)',
      docsPrivacyNote: 'ಟಿಪ್ಪಣಿಗಳಲ್ಲಿ ಪೂರ್ಣ ಆಧಾರ್ ಅಥವಾ ಪ್ಯಾನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಬೇಡಿ; ಕೌಂಟರ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.',
      priorityDeskLabel: 'ತತ್ಕಾಲ್ / ಆದ್ಯತಾ ಡೆಸ್ಕ್ ಮತ್ತು ಅದೇ ದಿನದ ರಸೀದಿ (+₹40)',
      laminatedCopyLabel: 'ಮುದ್ರಿತ ಮತ್ತು ಲ್ಯಾಮಿನೇಟ್ ಮಾಡಿದ ಪ್ರಮಾಣಪತ್ರ ಪ್ರತಿ (+₹30)',
      customerPrefsHeading: 'ಗ್ರಾಹಕರ ಮಾಹಿತಿ ಮತ್ತು ಪಾವತಿ ವಿಧಾನ',
      customerName: 'ಗ್ರಾಹಕರ ಹೆಸರು',
      customerNamePlaceholder: 'ಪೂರ್ಣ ಹೆಸರು',
      phoneNumber: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      phonePlaceholder: '10 ಅಂಕಿಯ ಮೊಬೈಲ್',
      paymentMethod: 'ಪಾವತಿ ವಿಧಾನ',
      payAtPickup: 'ಕೌಂಟರ್‌ನಲ್ಲಿ ಪಾವತಿಸಿ',
      payUpi: 'ಕೌಂಟರ್ UPI QR',
      payCash: 'ಕೌಂಟರ್ ನಗದು',
      payCard: 'ಡೆಬಿಟ್ / ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್',
      specialNotes: 'ವಿಶೇಷ ಸೂಚನೆಗಳು (ಐಚ್ಛಿಕ)',
      specialNotesPlaceholder: 'ಪುಟಗಳ ಶ್ರೇಣಿ, ತುರ್ತು ಸಮಯ ಅಥವಾ ಇತರೆ ಸೂಚನೆಗಳು...',
      autoGenerateBill: 'ಸಲ್ಲಿಸಿದ ತಕ್ಷಣ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಬಿಲ್ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್ ರಚಿಸಿ',
      estimateTitle: 'ಅಂದಾಜು ವೆಚ್ಚ',
      estimateSub: 'ಲೈವ್ ದರ ಪಟ್ಟಿ ಲೆಕ್ಕಾಚಾರ',
      estimatedTotal: 'ಒಟ್ಟು ಅಂದಾಜು ಮೊತ್ತ',
      transferPrincipal: 'ವರ್ಗಾವಣೆ ಮೊತ್ತ',
      serviceFee: 'ಸೇವಾ ಶುಲ್ಕ',
      priorityFeeLabel: 'ಆದ್ಯತಾ / ತತ್ಕಾಲ್ ಡೆಸ್ಕ್',
      laminatedFeeLabel: 'ಮುದ್ರಿತ ಮತ್ತು ಲ್ಯಾಮಿನೇಟ್ ಪ್ರತಿ',
      pdfMergeLabel: 'PDF ವಿಲೀನ ಶುಲ್ಕ',
      submittingBtn: 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
      submitWithBillBtn: 'ಆರ್ಡರ್ ಸಲ್ಲಿಸಿ ಮತ್ತು ಬಿಲ್ ರಚಿಸಿ',
      submitOrderBtn: 'ಸೇವಾ ಆರ್ಡರ್ ಸಲ್ಲಿಸಿ',
      trackingHint: 'ನಿಮ್ಮ ಆರ್ಡರ್‌ಗೆ ಲೈವ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಕೋಡ್ (CCC-XXXXXX) ದೊರೆಯುತ್ತದೆ.',
      submittedTitle: 'ಸೇವಾ ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಕೆಯಾಗಿದೆ',
      submittedDesc: 'ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಚಾರ್‌ವಿ ಸೈಬರ್ ಸೆಂಟರ್ ಕೌಂಟರ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ ಮತ್ತು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ.',
      trackingCodeLabel: 'ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಕೋಡ್',
      generatedBillLabel: 'ರಚಿಸಲಾದ ಬಿಲ್ / ಇನ್‌ವಾಯ್ಸ್',
      notRequested: 'ವಿನಂತಿಸಲಾಗಿಲ್ಲ',
      viewPrintInvoice: 'ಇನ್‌ವಾಯ್ಸ್ ನೋಡಿ ಮತ್ತು ಪ್ರಿಂಟ್ ಮಾಡಿ',
      trackLiveStatus: 'ಲೈವ್ ಸ್ಥಿತಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
      placeAnotherOrder: 'ಮತ್ತೊಂದು ಆರ್ಡರ್ ಮಾಡಿ',
    },
    dashboard: {
      title: 'ಗ್ರಾಹಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      signInDesc: 'ನಿಮ್ಮ ಪ್ರಿಂಟಿಂಗ್, ಸ್ಕ್ಯಾನಿಂಗ್, ಹಣ ವರ್ಗಾವಣೆ ಮತ್ತು ಸರ್ಕಾರಿ ಸೇವಾ ಆರ್ಡರ್‌ಗಳನ್ನು ನೋಡಲು ಹಾಗೂ ಬಿಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಗೂಗಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      addPhone: 'ಫೋನ್ ಸಂಖ್ಯೆ ಸೇರಿಸಿ',
      phonePrefix: 'ಫೋನ್:',
      save: 'ಉಳಿಸಿ',
      saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
      cancel: 'ರದ್ದುಮಾಡಿ',
      newOrderBtn: 'ಹೊಸ ಸೇವಾ ಆರ್ಡರ್',
      totalOrders: 'ಒಟ್ಟು ಆರ್ಡರ್‌ಗಳು',
      activeJobs: 'ಪ್ರಗತಿಯಲ್ಲಿರುವ ಕೆಲಸಗಳು',
      totalValue: 'ಒಟ್ಟು ಆರ್ಡರ್ ಮೌಲ್ಯ',
      pendingBalance: 'ಬಾಕಿ ಇರುವ ಬಿಲ್ ಮೊತ್ತ',
      filterAll: 'ಎಲ್ಲಾ ಆರ್ಡರ್‌ಗಳು',
      filterActive: 'ಸಕ್ರಿಯ',
      filterCompleted: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
      filterCancelled: 'ರದ್ದುಗೊಂಡಿದೆ',
      searchPlaceholder: 'ಕೋಡ್ CCC- ಅಥವಾ ಸೇವೆ ಹುಡುಕಿ...',
      emptyTitle: 'ಇನ್ನೂ ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳಿಲ್ಲ',
      emptyFilteredTitle: 'ಆಯ್ಕೆ ಮಾಡಿದ ಫಿಲ್ಟರ್‌ಗೆ ಆರ್ಡರ್‌ಗಳಿಲ್ಲ',
      emptyDesc: 'ಪ್ರಗತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ಮತ್ತು ಬಿಲ್ ಪಡೆಯಲು ನಿಮ್ಮ ಮೊದಲ ಸೇವಾ ಆರ್ಡರ್ ಸಲ್ಲಿಸಿ.',
      emptyFilteredDesc: 'ಬೇರೆ ಸ್ಟೇಟಸ್ ಟ್ಯಾಬ್ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಹುಡುಕಾಟವನ್ನು ತೆರವುಗೊಳಿಸಿ.',
      bookFirstCta: 'ಮೊದಲ ಸೇವೆ ಬುಕ್ ಮಾಡಿ',
      colTracking: 'ಟ್ರ್ಯಾಕಿಂಗ್ ಕೋಡ್',
      colService: 'ಸೇವೆ',
      colDetails: 'ವಿವರಗಳು',
      colStatus: 'ಸ್ಥಿತಿ',
      colAmount: 'ಮೊತ್ತ',
      colActions: 'ಕ್ರಿಯೆಗಳು',
      actionTrack: 'ಟ್ರ್ಯಾಕ್',
      actionInvoice: 'ಇನ್‌ವಾಯ್ಸ್',
      actionCreateBill: 'ಬಿಲ್ ರಚಿಸಿ',
      actionCancel: 'ರದ್ದು',
      actionCancelling: 'ರದ್ದಾಗುತ್ತಿದೆ...',
    },
    tracking: {
      title: 'ಲೈವ್ ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್',
      subtitle: 'ಟ್ರ್ಯಾಕಿಂಗ್ ಕೋಡ್ (CCC-XXXXXX) ಮೂಲಕ ಹುಡುಕಿ ಅಥವಾ ಕೆಳಗಿನ ಆರ್ಡರ್ ಆಯ್ಕೆಮಾಡಿ.',
      signInDesc: 'ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳ ಲೈವ್ ಹಂತಗಳನ್ನು ನೋಡಲು ಗೂಗಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      searchPlaceholder: 'ಟ್ರ್ಯಾಕಿಂಗ್ ಕೋಡ್ CCC- ನಮೂದಿಸಿ...',
      yourOrders: 'ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳು',
      foundSuffix: 'ಲಭ್ಯವಿದೆ',
      noOrders: 'ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      selectOrderHint: 'ಲೈವ್ ಪ್ರಗತಿಯನ್ನು ನೋಡಲು ಪಟ್ಟಿಯಿಂದ ಒಂದು ಆರ್ಡರ್ ಆಯ್ಕೆಮಾಡಿ.',
      orderTotal: 'ಒಟ್ಟು ಮೊತ್ತ',
      cancelledTitle: 'ಆರ್ಡರ್ ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ',
      cancelledDesc: 'ಪ್ರಕ್ರಿಯೆ ಪ್ರಾರಂಭವಾಗುವ ಮೊದಲು ಈ ವಿನಂತಿಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.',
      timelineTitle: 'ಲೈವ್ ಪ್ರಗತಿ ಹಂತಗಳು',
      step1Title: '01. ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
      step1Desc: 'ಚಾರ್‌ವಿ ಸೈಬರ್ ಸೆಂಟರ್ ಕೌಂಟರ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ',
      step2Title: '02. ಪ್ರಗತಿಯಲ್ಲಿದೆ',
      step2Desc: 'ಡೆಸ್ಕ್‌ನಲ್ಲಿ ಕೆಲಸ / ಪೋರ್ಟಲ್ ಸಲ್ಲಿಕೆ ನಡೆಯುತ್ತಿದೆ',
      step3Title: '03. ಪಡೆಯಲು ಸಿದ್ಧವಾಗಿದೆ',
      step3Desc: 'ಪೂರ್ಣಗೊಂಡಿದೆ, ಕೌಂಟರ್‌ನಿಂದ ಪಡೆಯಲು ಸಿದ್ಧವಾಗಿದೆ',
      step4Title: '04. ಪೂರ್ಣಗೊಂಡಿದೆ ಮತ್ತು ಪಾವತಿಸಲಾಗಿದೆ',
      step4Desc: 'ವಿತರಿಸಲಾಗಿದೆ ಮತ್ತು ಪಾವತಿ ಮುಕ್ತಾಯಗೊಂಡಿದೆ',
      stageDone: 'ಮುಗಿದಿದೆ',
      stageCurrent: 'ಪ್ರಸ್ತುತ ಹಂತ',
      stageUpcoming: 'ಮುಂದಿನ ಹಂತ',
      customerNote: 'ಗ್ರಾಹಕರ ಟಿಪ್ಪಣಿ',
      noCustomerNote: 'ಯಾವುದೇ ಗ್ರಾಹಕ ಟಿಪ್ಪಣಿ ಇಲ್ಲ.',
      counterRemark: 'ಕೌಂಟರ್ ಡೆಸ್ಕ್ ಟಿಪ್ಪಣಿ',
      awaitingOperator: 'ಆಪರೇಟರ್ ನವೀಕರಣಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದೆ.',
      viewPrintBill: 'ಬಿಲ್ / ಇನ್‌ವಾಯ್ಸ್ ನೋಡಿ ಮತ್ತು ಪ್ರಿಂಟ್ ಮಾಡಿ',
      generateBillBtn: 'ಆರ್ಡರ್‌ಗಾಗಿ ಬಿಲ್ ರಚಿಸಿ',
    },
    billing: {
      title: 'ಬಿಲ್ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್ ಸ್ಟುಡಿಯೋ',
      subtitle: 'ಐಚ್ಛಿಕ GST ಯೊಂದಿಗೆ ವಿವರವಾದ ಸೇವಾ ಬಿಲ್‌ಗಳನ್ನು ರಚಿಸಿ, ಆರ್ಡರ್‌ಗಳಿಗೆ ಲಿಂಕ್ ಮಾಡಿ ಮತ್ತು PDF ಪ್ರಿಂಟ್ ಮಾಡಿ.',
      signInBannerBold: 'ಬಿಲ್‌ಗಳನ್ನು ಉಳಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ:',
      signInBannerText: 'ಕೆಳಗೆ ಮೊತ್ತವನ್ನು ಲೆಕ್ಕಹಾಕಿ, ನಂತರ ಅಧಿಕೃತ ಇನ್‌ವಾಯ್ಸ್ ಉಳಿಸಲು ಗೂಗಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      createHeading: 'ಹೊಸ ಬಿಲ್ / ಇನ್‌ವಾಯ್ಸ್ ರಚಿಸಿ',
      linkOrderLabel: 'ಆರ್ಡರ್ ಲಿಂಕ್:',
      standaloneOption: 'ಪ್ರತ್ಯೇಕ / ಕೌಂಟರ್ ಬಿಲ್',
      customerNameLabel: 'ಗ್ರಾಹಕರ ಹೆಸರು',
      phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ',
      emailLabel: 'ಇಮೇಲ್ (ಐಚ್ಛಿಕ)',
      quickPresetsLabel: 'ತ್ವರಿತ ಸೇವಾ ದರಗಳು',
      addCustomLine: 'ಹೊಸ ಐಟಂ ಸೇರಿಸಿ',
      colDescription: 'ವಿವರ',
      colCategory: 'ವಿಭಾಗ',
      colQty: 'ಪ್ರಮಾಣ',
      colRate: 'ದರ (₹)',
      colAmount: 'ಮೊತ್ತ',
      catPrinting: 'ಪ್ರಿಂಟಿಂಗ್',
      catScanning: 'ಸ್ಕ್ಯಾನಿಂಗ್',
      catTransfer: 'ಹಣ ವರ್ಗಾವಣೆ',
      catGovt: 'ಸರ್ಕಾರಿ ಸೇವೆಗಳು',
      catBinding: 'ಬೈಂಡಿಂಗ್',
      catOther: 'ಇತರೆ',
      gstLabel: 'GST / ತೆರಿಗೆ ದರ',
      gstZero: '0% (ಸಾಮಾನ್ಯ ಸೇವಾ ರಸೀದಿ)',
      discountLabel: 'ರಿಯಾಯಿತಿ (₹)',
      paymentMethodLabel: 'ಪಾವತಿ ವಿಧಾನ',
      paymentStatusLabel: 'ಪಾವತಿ ಸ್ಥಿತಿ',
      remarksLabel: 'ಇನ್‌ವಾಯ್ಸ್ ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)',
      remarksPlaceholder: 'ಧನ್ಯವಾದ ಟಿಪ್ಪಣಿ ಅಥವಾ UPI ಉಲ್ಲೇಖ',
      subtotal: 'ಉಪ-ಮೊತ್ತ',
      discount: 'ರಿಯಾಯಿತಿ',
      gstPrefix: 'GST',
      totalBillAmount: 'ಒಟ್ಟು ಬಿಲ್ ಮೊತ್ತ',
      generatingBtn: 'ಇನ್‌ವಾಯ್ಸ್ ರಚಿಸಲಾಗುತ್ತಿದೆ...',
      saveGenerateBtn: 'ಉಳಿಸಿ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್ ರಚಿಸಿ',
      createdSuccessPrefix: 'ಇನ್‌ವಾಯ್ಸ್',
      createdSuccessSuffix: 'ರಚಿಸಲಾಗಿದೆ. ಪ್ರಿಂಟ್ ಮಾಡಲು ಕೆಳಗೆ ನೋಡಿ.',
      savedHeading: 'ಉಳಿಸಿದ ಬಿಲ್‌ಗಳು ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್‌ಗಳು',
      savedSub: 'PDF ಅಥವಾ CSV ಪಡೆಯಲು ನೋಡಿ / ಪ್ರಿಂಟ್ ಕ್ಲಿಕ್ ಮಾಡಿ',
      searchPlaceholder: 'INV- ಅಥವಾ ಗ್ರಾಹಕರನ್ನು ಹುಡುಕಿ...',
      emptySignedIn: 'ಇನ್ನೂ ಯಾವುದೇ ಇನ್‌ವಾಯ್ಸ್‌ಗಳನ್ನು ರಚಿಸಲಾಗಿಲ್ಲ.',
      emptySignedOut: 'ಉಳಿಸಿದ ಬಿಲ್‌ಗಳನ್ನು ನೋಡಲು ಗೂಗಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      colInvoiceNo: 'ಇನ್‌ವಾಯ್ಸ್ #',
      colCustomer: 'ಗ್ರಾಹಕರು',
      colIssued: 'ದಿನಾಂಕ',
      colPayment: 'ಪಾವತಿ',
      colTotal: 'ಒಟ್ಟು',
      colActions: 'ಕ್ರಿಯೆಗಳು',
      markPaid: 'ಪಾವತಿಸಲಾಗಿದೆ',
      viewPrint: 'ನೋಡಿ / ಪ್ರಿಂಟ್',
    },
    invoiceModal: {
      markPaid: 'ಪಾವತಿಸಲಾಗಿದೆ',
      voidBtn: 'ರದ್ದು (Void)',
      csvBtn: 'CSV',
      printPdfBtn: 'ಪ್ರಿಂಟ್ / PDF ಉಳಿಸಿ',
      taxInvoiceLabel: 'ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್ / ಬಿಲ್',
      issuedPrefix: 'ದಿನಾಂಕ:',
      orderRefPrefix: 'ಆರ್ಡರ್ ಉಲ್ಲೇಖ:',
      billedTo: 'ಗ್ರಾಹಕರ ವಿವರ',
      settlementDetails: 'ಪಾವತಿ ವಿವರಗಳು',
      statusPrefix: 'ಸ್ಥಿತಿ:',
      methodPrefix: 'ವಿಧಾನ:',
      colDesc: 'ಸೇವೆಯ ವಿವರ',
      colQty: 'ಪ್ರಮಾಣ',
      colRate: 'ದರ',
      colAmount: 'ಮೊತ್ತ',
      loadingItems: 'ಬಿಲ್ ವಿವರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
      noItems: 'ಯಾವುದೇ ಐಟಂಗಳು ದಾಖಲಾಗಿಲ್ಲ.',
      notesTerms: 'ಟಿಪ್ಪಣಿಗಳು ಮತ್ತು ನಿಯಮಗಳು',
      defaultTerms: 'ಚಾರ್‌ವಿ ಸೈಬರ್ ಸೆಂಟರ್ ಆಯ್ಕೆ ಮಾಡಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ದಾಖಲೆಗಳನ್ನು ಪಡೆಯಲು ದಯವಿಟ್ಟು ಈ ಬಿಲ್ ಇಟ್ಟುಕೊಳ್ಳಿ.',
      subtotal: 'ಉಪ-ಮೊತ್ತ',
      discount: 'ರಿಯಾಯಿತಿ',
      grandTotal: 'ಒಟ್ಟು ಮೊತ್ತ',
      footerNote: 'ಗಣಕಯಂತ್ರ ರಚಿತ ಇನ್‌ವಾಯ್ಸ್ · ಚಾರ್‌ವಿ ಸೈಬರ್ ಸೆಂಟರ್',
      signatory: 'ಅಧಿಕೃತ ಕೌಂಟರ್ ಸಹಿ',
    },
    operator: {
      title: 'ಅಂಗಡಿ ಕೌಂಟರ್ ಡೆಸ್ಕ್',
      subtitle: 'ಎಲ್ಲಾ ಗ್ರಾಹಕರ ಆರ್ಡರ್ ಪ್ರಗತಿ ನವೀಕರಿಸಿ, ಪಾವತಿ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಬಿಲ್ ರಚಿಸಿ.',
      searchPlaceholder: 'ಗ್ರಾಹಕರು ಅಥವಾ CCC- ಹುಡುಕಿ...',
      emptyQueue: 'ಈ ವಿಭಾಗದಲ್ಲಿ ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳಿಲ್ಲ.',
      orderStatus: 'ಆರ್ಡರ್ ಸ್ಥಿತಿ',
      payment: 'ಪಾವತಿ',
      counterRemark: 'ಕೌಂಟರ್ ಡೆಸ್ಕ್ ಟಿಪ್ಪಣಿ',
      remarkPlaceholder: 'ಉದಾ. ಶೆಲ್ಫ್ B ನಲ್ಲಿ ಸಿದ್ಧ / UTR ಉಲ್ಲೇಖ',
      saveNote: 'ಟಿಪ್ಪಣಿ ಉಳಿಸಿ',
      viewBill: 'ಬಿಲ್ ನೋಡಿ',
      createBill: 'ಬಿಲ್ ರಚಿಸಿ',
    },
    statuses: {
      received: 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
      processing: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
      ready: 'ಪಡೆಯಲು ಸಿದ್ಧ',
      completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
      cancelled: 'ರದ್ದುಗೊಂಡಿದೆ',
      paid: 'ಪಾವತಿಸಲಾಗಿದೆ',
      unpaid: 'ಬಾಕಿ ಇದೆ',
      partial: 'ಭಾಗಶಃ',
      void: 'ರದ್ದುಗೊಂಡ ಬಿಲ್',
    },
    services: {
      printing: 'ಪ್ರಿಂಟಿಂಗ್',
      scanning: 'ಸ್ಕ್ಯಾನಿಂಗ್',
      money_transfer: 'ಹಣ ವರ್ಗಾವಣೆ',
      govt_services: 'ಸರ್ಕಾರಿ ಸೇವೆ',
    },
  },
};
