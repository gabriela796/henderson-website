(function () {
  const STORAGE_KEY = 'henderson-language';
  const config = Object.assign(
    {
      enableLanguageToggle: false,
      defaultLanguage: 'en'
    },
    window.HCSA_CONFIG || {}
  );

  const titleTranslations = {
    'Henderson Consulting & Associates | Funding, Technology & E-Commerce Advisory': 'Henderson Consulting & Associates | \u878d\u8d44\u3001\u6280\u672f\u4e0e\u7535\u5546\u54a8\u8be2',
    'Services | Henderson Consulting & Associates': '\u670d\u52a1 | Henderson Consulting & Associates',
    'Software Development, ERP & AI | Henderson Consulting & Associates': '\u8f6f\u4ef6\u5f00\u53d1\u3001ERP \u4e0e AI | Henderson Consulting & Associates',
    'Global E-Commerce Solutions | Henderson Consulting & Associates': '\u5168\u7403\u7535\u5546\u89e3\u51b3\u65b9\u6848 | Henderson Consulting & Associates',
    'About Us | Henderson Consulting & Associates': '\u5173\u4e8e\u6211\u4eec | Henderson Consulting & Associates',
    'Government Funding Programs | Henderson Consulting & Associates': '\u653f\u5e9c\u8d44\u52a9\u9879\u76ee | Henderson Consulting & Associates',
    'SR&ED Tax Credits | Henderson Consulting & Associates': 'SR&ED \u7a0e\u52a1\u62b5\u514d | Henderson Consulting & Associates',
    'Industries | Henderson Consulting & Associates': '\u884c\u4e1a\u9886\u57df | Henderson Consulting & Associates',
    'Blog | Henderson Consulting & Associates': '\u535a\u5ba2 | Henderson Consulting & Associates',
    'Blogs | Henderson Consulting & Associates': '\u535a\u5ba2 | Henderson Consulting & Associates',
    'Privacy Policy | Henderson Consulting & Associates': '\u9690\u79c1\u653f\u7b56 | Henderson Consulting & Associates',
    'Terms of Service | Henderson Consulting & Associates': '\u670d\u52a1\u6761\u6b3e | Henderson Consulting & Associates'
  };

  const metaTranslations = {
    'Henderson Consulting & Associates helps businesses across SR&ED advisory, funding programs, software development, ERP implementation, AI applications, and global e-commerce execution.': 'Henderson Consulting & Associates \u4e3a\u4f01\u4e1a\u63d0\u4f9b SR&ED \u54a8\u8be2\u3001\u653f\u5e9c\u8d44\u52a9\u3001\u8f6f\u4ef6\u5f00\u53d1\u3001ERP \u5b9e\u65bd\u3001AI \u5e94\u7528\u4e0e\u5168\u7403\u7535\u5546\u843d\u5730\u670d\u52a1\u3002',
    'Explore Henderson Consulting & Associates services across SR&ED advisory, funding programs, software development, ERP implementation, AI applications, and global e-commerce consulting.': '\u4e86\u89e3 Henderson Consulting & Associates \u5728 SR&ED\u3001\u653f\u5e9c\u8d44\u52a9\u3001\u8f6f\u4ef6\u5f00\u53d1\u3001ERP \u5b9e\u65bd\u3001AI \u5e94\u7528\u4e0e\u5168\u7403\u7535\u5546\u65b9\u9762\u7684\u670d\u52a1\u3002',
    'General software development, ERP implementation, and AI agent or application development services for businesses building scalable internal and customer-facing systems.': '\u4e3a\u4f01\u4e1a\u63d0\u4f9b\u901a\u7528\u8f6f\u4ef6\u5f00\u53d1\u3001ERP \u5b9e\u65bd\u4ee5\u53ca AI Agent / AI \u5e94\u7528\u5f00\u53d1\u670d\u52a1\u3002',
    'End-to-end global e-commerce solutions covering Shopify and Amazon setup, SKU strategy, digital marketing, compliance, supply chain planning, and cross-border growth execution.': '\u63d0\u4f9b\u7aef\u5230\u7aef\u5168\u7403\u7535\u5546\u89e3\u51b3\u65b9\u6848\uff0c\u6db5\u76d6 Shopify \u4e0e Amazon \u642d\u5efa\u3001SKU \u7b56\u7565\u3001\u6570\u5b57\u8425\u9500\u3001\u5408\u89c4\u3001\u4f9b\u5e94\u94fe\u89c4\u5212\u4e0e\u8de8\u5883\u589e\u957f\u6267\u884c\u3002',
    'Learn about Henderson Consulting & Associates, an advisory and implementation firm supporting clients across funding strategy, technology delivery, ERP implementation, AI applications, and e-commerce growth.': '\u4e86\u89e3 Henderson Consulting & Associates\uff0c\u4e00\u5bb6\u8986\u76d6\u878d\u8d44\u7b56\u7565\u3001\u6280\u672f\u4ea4\u4ed8\u3001ERP \u5b9e\u65bd\u3001AI \u5e94\u7528\u4e0e\u7535\u5546\u589e\u957f\u7684\u54a8\u8be2\u4e0e\u5b9e\u65bd\u516c\u53f8\u3002'
  };

  const textTranslations = {
    'Home': '\u9996\u9875',
    'About': '\u5173\u4e8e\u6211\u4eec',
    'About Us': '\u5173\u4e8e\u6211\u4eec',
    'Services': '\u670d\u52a1',
    'Services Overview': '\u670d\u52a1\u603b\u89c8',
    'Funding Programs': '\u653f\u5e9c\u8865\u8d34\u9879\u76ee',
    'Industries': '\u884c\u4e1a\u9886\u57df',
    'Blogs': '\u535a\u5ba2',
    'Contact': '\u8054\u7cfb\u6211\u4eec',
    'Privacy Policy': '\u9690\u79c1\u653f\u7b56',
    'Terms of Service': '\u670d\u52a1\u6761\u6b3e',
    'Schedule a Consultation': '\u9884\u7ea6\u54a8\u8be2',
    'Schedule Your Consultation': '\u9884\u7ea6\u60a8\u7684\u54a8\u8be2',
    'Learn More': '\u4e86\u89e3\u66f4\u591a',
    'View Service': '\u67e5\u770b\u670d\u52a1',
    'Company': '\u516c\u53f8',
    'Monday - Friday, 9:00 AM - 5:00 PM EST': '\u5468\u4e00\u81f3\u5468\u4e94\uff0c\u4e1c\u90e8\u65f6\u95f4 9:00 AM - 5:00 PM',
    'Funding Advisory • Software • ERP • AI • E-Commerce': '\u878d\u8d44\u54a8\u8be2 \u2022 \u8f6f\u4ef6 \u2022 ERP \u2022 AI \u2022 \u7535\u5546',
    'Funding, Technology, and Growth Advisory': '\u878d\u8d44\u3001\u6280\u672f\u4e0e\u589e\u957f\u54a8\u8be2',
    'Strategic Support for SR&ED Funding, Software, ERP, AI, and Global E-Commerce': '\u4e3a\u878d\u8d44\u3001\u8f6f\u4ef6\u3001ERP\u3001AI \u4e0e\u5168\u7403\u7535\u5546\u63d0\u4f9b\u6218\u7565\u4e0e\u843d\u5730\u652f\u6301',
    'Our Services': '\u6211\u4eec\u7684\u670d\u52a1',
    'A Broader Service Platform': '\u66f4\u5b8c\u6574\u7684\u670d\u52a1\u4f53\u7cfb',
    'A Trusted Partner for Growth, Technology, and Expansion': '\u503c\u5f97\u4fe1\u8d56\u7684\u589e\u957f\u3001\u6280\u672f\u4e0e\u6269\u5f20\u5408\u4f5c\u4f19\u4f34',
    'About Our Firm': '\u5173\u4e8e\u6211\u4eec',
    'Trusted Government Funding Advisors': '\u653f\u5e9c\u8d44\u52a9\u54a8\u8be2\u4e13\u5bb6',
    'Funding Secured': '\u5df2\u534f\u52a9\u83b7\u53d6\u8d44\u52a9',
    'Years Experience': '\u4ece\u4e1a\u7ecf\u9a8c',
    'Clients Served': '\u670d\u52a1\u5ba2\u6237',
    'Ready to Get Started?': '\u51c6\u5907\u5f00\u59cb\u4e86\u5417\uff1f',
    'Let\'s Discuss Your Business Priorities': '\u4e00\u8d77\u8ba8\u8bba\u60a8\u7684\u4e1a\u52a1\u91cd\u70b9',
    'Confidential, no-obligation discussion': '\u4fdd\u5bc6\u3001\u65e0\u4e49\u52a1\u6c9f\u901a',
    'Preliminary eligibility assessment': '\u521d\u6b65\u8bc4\u4f30\u4e0e\u5224\u65ad',
    'Clear explanation of next steps': '\u6e05\u6670\u8bf4\u660e\u540e\u7eed\u6b65\u9aa4',
    'Schedule a Meeting by Email': '\u901a\u8fc7\u90ae\u4ef6\u9884\u7ea6\u4f1a\u8bae',
    'A Practical Delivery Model Across Four Core Capabilities': '\u56f4\u7ed5\u56db\u5927\u6838\u5fc3\u80fd\u529b\u7684\u52a1\u5b9e\u4ea4\u4ed8\u6a21\u5f0f',
    'Advisory and Implementation Services for Growth, Technology, and Expansion': '\u9762\u5411\u589e\u957f\u3001\u6280\u672f\u4e0e\u6269\u5f20\u7684\u54a8\u8be2\u4e0e\u5b9e\u65bd\u670d\u52a1',
    'Service Lines': '\u670d\u52a1\u7ebf',
    'How We Work': '\u6211\u4eec\u7684\u5de5\u4f5c\u65b9\u5f0f',
    'Assessment': '\u8bc4\u4f30',
    'Execution': '\u6267\u884c',
    'Implementation': '\u5b9e\u65bd',
    'Outcomes': '\u6210\u679c',
    'Optimization': '\u4f18\u5316',
    'Need help choosing the right service path?': '\u9700\u8981\u5e2e\u52a9\u5224\u65ad\u6700\u5408\u9002\u7684\u670d\u52a1\u8def\u5f84\u5417\uff1f',
    'Next Step': '\u4e0b\u4e00\u6b65',
    'Global E-Commerce Solutions': '\u5168\u7403\u7535\u5546\u89e3\u51b3\u65b9\u6848',
    'Software Development, ERP & AI': '\u8f6f\u4ef6\u5f00\u53d1\u3001ERP \u4e0e AI',
    'Government Funding Programs': '\u653f\u5e9c\u8d44\u52a9\u9879\u76ee',
    'SR&ED Advisory': 'SR&ED \u54a8\u8be2',
    'Dedicated to Helping Canadian Businesses Thrive': '\u81f4\u529b\u4e8e\u5e2e\u52a9\u4f01\u4e1a\u6301\u7eed\u6210\u957f',
    'Our Story': '\u6211\u4eec\u7684\u6545\u4e8b',
    'Built on Expertise, Driven by Results': '\u4ee5\u4e13\u4e1a\u4e3a\u57fa\u7840\uff0c\u4ee5\u7ed3\u679c\u4e3a\u5bfc\u5411',
    'Our Foundation': '\u6211\u4eec\u7684\u6839\u57fa',
    'Mission & Values': '\u4f7f\u547d\u4e0e\u4ef7\u503c\u89c2',
    'Our Mission': '\u6211\u4eec\u7684\u4f7f\u547d',
    'Our Vision': '\u6211\u4eec\u7684\u613f\u666f',
    'Integrity': '\u8bda\u4fe1',
    'Excellence': '\u5353\u8d8a',
    'Partnership': '\u5408\u4f5c',
    'Innovation': '\u521b\u65b0',
    'Our Team': '\u6211\u4eec\u7684\u56e2\u961f',
    'Leadership': '\u9886\u5bfc\u56e2\u961f',
    'Our Expertise': '\u6211\u4eec\u7684\u4e13\u4e1a\u80fd\u529b',
    'A Multidisciplinary Approach': '\u8de8\u5b66\u79d1\u7efc\u5408\u65b9\u6cd5',
    'Client Value Delivered': '\u5df2\u521b\u9020\u5ba2\u6237\u4ef7\u503c',
    'Ready to Work Together?': '\u51c6\u5907\u5408\u4f5c\u4e86\u5417\uff1f',
    'Join a Team That Values Expertise, Integrity, and Impact': '\u52a0\u5165\u91cd\u89c6\u4e13\u4e1a\u3001\u8bda\u4fe1\u4e0e\u5f71\u54cd\u529b\u7684\u56e2\u961f',
    'Join Our Team': '\u52a0\u5165\u6211\u4eec\u7684\u56e2\u961f',
    'Why Henderson': '\u4e3a\u4ec0\u4e48\u9009\u62e9 Henderson',
    'A Rewarding Career Path': '\u503c\u5f97\u6295\u5165\u7684\u804c\u4e1a\u53d1\u5c55\u8def\u5f84',
    'Benefits': '\u798f\u5229',
    'What We Offer': '\u6211\u4eec\u63d0\u4f9b\u4ec0\u4e48',
    'Competitive Compensation': '\u6709\u7ade\u4e89\u529b\u7684\u85aa\u916c',
    'Health & Wellness': '\u5065\u5eb7\u4e0e\u4fdd\u969c',
    'Flexible Work': '\u7075\u6d3b\u529e\u516c',
    'Professional Development': '\u4e13\u4e1a\u6210\u957f',
    'Generous Time Off': '\u5145\u8db3\u4f11\u5047',
    'Growth Opportunities': '\u6210\u957f\u673a\u4f1a',
    'Opportunities': '\u673a\u4f1a',
    'Current Openings': '\u5f53\u524d\u804c\u4f4d',
    'Please review these terms carefully before using our website or engaging our services.': '\u5728\u4f7f\u7528\u6211\u4eec\u7684\u7f51\u7ad9\u6216\u59d4\u6258\u6211\u4eec\u7684\u670d\u52a1\u524d\uff0c\u8bf7\u4ed4\u7ec6\u9605\u8bfb\u4ee5\u4e0b\u6761\u6b3e\u3002',
    'Last updated: November 2025': '\u6700\u540e\u66f4\u65b0\uff1a2025 \u5e74 11 \u6708',
    '1. Agreement to Terms': '1. \u6761\u6b3e\u63a5\u53d7',
    '2. Description of Services': '2. \u670d\u52a1\u8bf4\u660e',
    '3. Client Responsibilities': '3. \u5ba2\u6237\u8d23\u4efb',
    '4. Professional Standards': '4. \u4e13\u4e1a\u6807\u51c6',
    '5. Fees and Payment': '5. \u8d39\u7528\u4e0e\u4ed8\u6b3e',
    '6. Confidentiality': '6. \u4fdd\u5bc6',
    'Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.': '\u6211\u4eec\u91cd\u89c6\u60a8\u7684\u9690\u79c1\u3002\u672c\u653f\u7b56\u8bf4\u660e\u6211\u4eec\u5982\u4f55\u6536\u96c6\u3001\u4f7f\u7528\u5e76\u4fdd\u62a4\u60a8\u7684\u4e2a\u4eba\u4fe1\u606f\u3002',
    'Introduction': '\u7b80\u4ecb',
    'Information We Collect': '\u6211\u4eec\u6536\u96c6\u7684\u4fe1\u606f',
    'How We Use Your Information': '\u6211\u4eec\u5982\u4f55\u4f7f\u7528\u60a8\u7684\u4fe1\u606f',
    'Cookies and Tracking Technologies': 'Cookie \u4e0e\u8ddf\u8e2a\u6280\u672f',
    'Information Sharing and Disclosure': '\u4fe1\u606f\u5171\u4eab\u4e0e\u62ab\u9732',
    'Data Security': '\u6570\u636e\u5b89\u5168',
    'Data Retention': '\u6570\u636e\u4fdd\u5b58',
    'Your Rights': '\u60a8\u7684\u6743\u5229',
    'Government Grants & Funding Programs': '\u653f\u5e9c\u8865\u52a9\u4e0e\u8d44\u52a9\u9879\u76ee',
    'Comprehensive Funding Strategy': '\u5168\u9762\u8d44\u52a9\u7b56\u7565',
    'Programs Tracked': '\u8ddf\u8e2a\u9879\u76ee\u6570',
    'Program Categories': '\u9879\u76ee\u7c7b\u522b',
    'Types of Funding Available': '\u53ef\u7533\u8bf7\u7684\u8d44\u52a9\u7c7b\u578b',
    'Non-Repayable Grants': '\u65e0\u9700\u507f\u8fd8\u7684\u8865\u52a9',
    'Tax Credits & Incentives': '\u7a0e\u52a1\u62b5\u514d\u4e0e\u6fc0\u52b1',
    'Repayable Contributions': '\u53ef\u507f\u8fd8\u8d44\u52a9',
    'Featured Programs': '\u91cd\u70b9\u9879\u76ee',
    'Key Funding Programs We Support': '\u6211\u4eec\u652f\u6301\u7684\u91cd\u70b9\u8d44\u52a9\u9879\u76ee',
    'How We Help You Access Funding': '\u6211\u4eec\u5982\u4f55\u5e2e\u52a9\u60a8\u83b7\u53d6\u8d44\u52a9',
    'Funding Assessment': '\u8d44\u52a9\u8bc4\u4f30',
    'Scientific Research & Experimental Development Tax Credits': '\u79d1\u5b66\u7814\u7a76\u4e0e\u8bd5\u9a8c\u53d1\u5c55\u7a0e\u52a1\u62b5\u514d',
    'Understanding SR&ED': '\u4e86\u89e3 SR&ED',
    'What is the SR&ED Program?': '\u4ec0\u4e48\u662f SR&ED \u9879\u76ee\uff1f',
    'Key Benefit': '\u6838\u5fc3\u4f18\u52bf',
    'Tax Credit Rates': '\u7a0e\u52a1\u62b5\u514d\u6bd4\u4f8b',
    'Understanding Your Potential Benefit': '\u4e86\u89e3\u60a8\u7684\u6f5c\u5728\u6536\u76ca',
    'Federal Credits': '\u8054\u90a6\u62b5\u514d',
    'Ontario Provincial Credits': '\u5b89\u7701\u7701\u7ea7\u62b5\u514d',
    'Sector-Specific Expertise': '\u9762\u5411\u884c\u4e1a\u7684\u4e13\u4e1a\u80fd\u529b',
    'Our Experience': '\u6211\u4eec\u7684\u7ecf\u9a8c',
    'Industries We Serve': '\u6211\u4eec\u670d\u52a1\u7684\u884c\u4e1a',
    'Software & Technology': '\u8f6f\u4ef6\u4e0e\u79d1\u6280',
    'Advanced Manufacturing': '\u5148\u8fdb\u5236\u9020',
    'Life Sciences & Healthcare': '\u751f\u547d\u79d1\u5b66\u4e0e\u533b\u7597\u5065\u5eb7',
    'Common Eligible Activities:': '\u5e38\u89c1\u53ef\u7533\u62a5\u6d3b\u52a8\uff1a',
    'Approval Rate': '\u901a\u8fc7\u7387',
    'Learn More About Our Team': '\u4e86\u89e3\u6211\u4eec\u7684\u56e2\u961f',
    'Since 2014': '\u59cb\u4e8e 2014 \u5e74',
    'Our Approach': '\u6211\u4eec\u7684\u65b9\u6cd5',
    'A Rigorous, Client-Centered Process': '\u4e25\u8c28\u4e14\u4ee5\u5ba2\u6237\u4e3a\u4e2d\u5fc3\u7684\u670d\u52a1\u6d41\u7a0b',
    'A Practical Delivery Model Across Advisory and Implementation Services': '\u8986\u76d6\u54a8\u8be2\u4e0e\u5b9e\u65bd\u670d\u52a1\u7684\u52a1\u5b9e\u4ea4\u4ed8\u6a21\u5f0f',
    'Discovery': '\u8c03\u7814',
    'Analysis': '\u5206\u6790',
    'Strategy': '\u7b56\u7565',
    'Preparation': '\u51c6\u5907',
    'Support': '\u652f\u6301',
    'Our Clients': '\u6211\u4eec\u7684\u5ba2\u6237',
    'Trusted by Leading Organizations': '\u53d7\u9886\u5148\u673a\u6784\u4fe1\u8d56',
    'The Henderson Difference': 'Henderson \u7684\u5dee\u5f02\u5316\u4f18\u52bf',
    'Multidisciplinary Expertise': '\u8de8\u9886\u57df\u4e13\u4e1a\u80fd\u529b',
    'Audit-Ready Documentation': '\u7ecf\u5f97\u8d77\u5ba1\u6838\u7684\u6587\u6863\u51c6\u5907',
    'Aligned Interests': '\u5229\u76ca\u4e00\u81f4',
    'Comprehensive Program Coverage': '\u5168\u9762\u7684\u9879\u76ee\u8986\u76d6',
    'Professional Credentials': '\u4e13\u4e1a\u8d44\u8d28',
    'Chartered Professional Accountants': '\u7279\u8bb8\u4e13\u4e1a\u4f1a\u8ba1\u5e08',
    'Professional Engineers': '\u6267\u4e1a\u5de5\u7a0b\u5e08',
    'SR&ED Certified Practitioners': 'SR&ED \u8ba4\u8bc1\u4ece\u4e1a\u8005',
    'Member of': '\u6210\u5458\u8d44\u683c',
    '100% Confidential': '100% \u4fdd\u5bc6',
    'Senior-level advisors': '\u8d44\u6df1\u987e\u95ee\u76f4\u63a5\u5bf9\u63a5',
    'No obligation': '\u65e0\u4efb\u4f55\u4e49\u52a1',
    'Life Sciences': '\u751f\u547d\u79d1\u5b66',
    'Financial Services': '\u91d1\u878d\u670d\u52a1',
    'Food & Agriculture': '\u98df\u54c1\u4e0e\u519c\u4e1a',
    'Clean Technology': '\u6e05\u6d01\u6280\u672f',
    'Construction & Engineering': '\u5efa\u7b51\u4e0e\u5de5\u7a0b',
    'Aerospace & Defense': '\u822a\u7a7a\u822a\u5929\u4e0e\u56fd\u9632',
    'Sector Expertise': '\u884c\u4e1a\u4e13\u957f',
    'View All Industries': '\u67e5\u770b\u5168\u90e8\u884c\u4e1a',
    'Established': '\u6210\u7acb',
    'Complimentary initial consultation': '\u514d\u8d39\u521d\u6b65\u54a8\u8be2',
    'Let\u2019s Talk About Your Next Initiative': '\u804a\u804a\u60a8\u7684\u4e0b\u4e00\u4e2a\u9879\u76ee',
    'Monday \u2013 Friday, 9:00 AM \u2013 5:00 PM EST': '\u5468\u4e00\u81f3\u5468\u4e94\uff0c\u4e1c\u90e8\u65f6\u95f4 9:00 AM - 5:00 PM',
    'Henderson Consulting & Associates is an advisory and implementation firm supporting businesses across funding strategy, software delivery, ERP implementation, AI applications, and global e-commerce growth.': 'Henderson Consulting & Associates \u662f\u4e00\u5bb6\u63d0\u4f9b\u54a8\u8be2\u4e0e\u5b9e\u65bd\u670d\u52a1\u7684\u516c\u53f8\uff0c\u652f\u6301\u4f01\u4e1a\u5728\u878d\u8d44\u7b56\u7565\u3001\u8f6f\u4ef6\u4ea4\u4ed8\u3001ERP \u5b9e\u65bd\u3001AI \u5e94\u7528\u4ee5\u53ca\u5168\u7403\u7535\u5546\u589e\u957f\u65b9\u9762\u7684\u53d1\u5c55\u3002',
    'Henderson Consulting & Associates supports Canadian businesses with funding advisory, technology delivery, ERP implementation, AI applications, and global e-commerce execution.': 'Henderson Consulting & Associates \u4e3a\u52a0\u62ff\u5927\u4f01\u4e1a\u63d0\u4f9b\u878d\u8d44\u54a8\u8be2\u3001\u6280\u672f\u4ea4\u4ed8\u3001ERP \u5b9e\u65bd\u3001AI \u5e94\u7528\u4e0e\u5168\u7403\u7535\u5546\u843d\u5730\u652f\u6301\u3002',
    'We help businesses secure funding, deliver software initiatives, implement ERP systems, build AI applications, and expand through global e-commerce with practical execution support.': '\u6211\u4eec\u5e2e\u52a9\u4f01\u4e1a\u83b7\u53d6\u8d44\u52a9\uff0c\u63a8\u8fdb\u8f6f\u4ef6\u9879\u76ee\u4ea4\u4ed8\uff0c\u5b9e\u65bd ERP \u7cfb\u7edf\uff0c\u6784\u5efa AI \u5e94\u7528\uff0c\u5e76\u901a\u8fc7\u52a1\u5b9e\u7684\u843d\u5730\u652f\u6301\u6269\u5c55\u5168\u7403\u7535\u5546\u4e1a\u52a1\u3002',
    'Our team combines financial, operational, and technical perspectives to support clients through complex initiatives that require both strategic planning and practical execution.': '\u6211\u4eec\u7684\u56e2\u961f\u878d\u5408\u8d22\u52a1\u3001\u8fd0\u8425\u4e0e\u6280\u672f\u89c6\u89d2\uff0c\u5e2e\u52a9\u5ba2\u6237\u63a8\u8fdb\u65e2\u9700\u8981\u6218\u7565\u89c4\u5212\u53c8\u9700\u8981\u52a1\u5b9e\u6267\u884c\u7684\u590d\u6742\u9879\u76ee\u3002',
    'We take a practical, outcome-driven approach to each engagement, whether the priority is recovering available incentives, launching new systems, or expanding into new markets.': '\u65e0\u8bba\u91cd\u70b9\u662f\u83b7\u53d6\u53ef\u7528\u6fc0\u52b1\uff0c\u4e0a\u7ebf\u65b0\u7cfb\u7edf\uff0c\u8fd8\u662f\u5f00\u62d3\u65b0\u5e02\u573a\uff0c\u6211\u4eec\u90fd\u4ee5\u52a1\u5b9e\u4e14\u7ed3\u679c\u5bfc\u5411\u7684\u65b9\u5f0f\u63a8\u8fdb\u6bcf\u4e00\u9879\u5408\u4f5c\u3002',
    'Our service structure now covers funding recovery, technology implementation, operational modernization, and digital commerce execution.': '\u6211\u4eec\u7684\u670d\u52a1\u4f53\u7cfb\u73b0\u5df2\u8986\u76d6\u878d\u8d44\u83b7\u53d6\u3001\u6280\u672f\u5b9e\u65bd\u3001\u8fd0\u8425\u5347\u7ea7\u4ee5\u53ca\u6570\u5b57\u7535\u5546\u843d\u5730\u3002',
    'Technical eligibility assessment': '\u6280\u672f\u5408\u683c\u6027\u8bc4\u4f30',
    'Project documentation and claim preparation': '\u9879\u76ee\u6587\u6863\u4e0e\u7533\u62a5\u6750\u6599\u51c6\u5907',
    'CRA audit support and defense': 'CRA \u5ba1\u6838\u652f\u6301\u4e0e\u5e94\u5bf9',
    'Provincial tax credit coordination': '\u7701\u7ea7\u7a0e\u6536\u62b5\u514d\u534f\u540c\u89c4\u5212',
    'IRAP and NRC programs': 'IRAP \u4e0e NRC \u9879\u76ee',
    'CanExport and trade funding': 'CanExport \u4e0e\u8d38\u6613\u8d44\u52a9',
    'Digital media and film tax credits': '\u6570\u5b57\u5a92\u4f53\u4e0e\u5f71\u89c6\u7a0e\u6536\u62b5\u514d',
    'Provincial innovation incentives': '\u5404\u7701\u521b\u65b0\u6fc0\u52b1\u9879\u76ee',
    'Custom software delivery': '\u5b9a\u5236\u8f6f\u4ef6\u4ea4\u4ed8',
    'ERP implementation support': 'ERP \u5b9e\u65bd\u652f\u6301',
    'AI agents and AI applications': 'AI Agent \u4e0e AI \u5e94\u7528',
    'Workflow and integration planning': '\u5de5\u4f5c\u6d41\u4e0e\u96c6\u6210\u89c4\u5212',
    'Shopify and Amazon launch support': 'Shopify \u4e0e Amazon \u4e0a\u7ebf\u652f\u6301',
    'Product, SKU, and listing strategy': '\u4ea7\u54c1\u3001SKU \u4e0e\u5217\u8868\u7b56\u7565',
    'Digital marketing and growth support': '\u6570\u5b57\u8425\u9500\u4e0e\u589e\u957f\u652f\u6301',
    'Compliance and fulfillment planning': '\u5408\u89c4\u4e0e\u5c65\u7ea6\u89c4\u5212',
    '\u00a9 2025 Henderson Consulting & Associates. All rights reserved.': '\u00a9 2025 Henderson Consulting & Associates\u3002\u4fdd\u7559\u6240\u6709\u6743\u5229\u3002',
    '© 2014–2026 Henderson Consulting & Associates. All rights reserved.': '\u00a9 2025 Henderson Consulting & Associates\u3002\u4fdd\u7559\u6240\u6709\u6743\u5229\u3002',
    'Advisory and Implementation Services for Growth, Technology, and Expansion': '\u9762\u5411\u589e\u957f\u3001\u6280\u672f\u4e0e\u6269\u5f20\u7684\u54a8\u8be2\u4e0e\u5b9e\u65bd\u670d\u52a1',
    'A Practical Delivery Model Across Four Core Capabilities': '\u56f4\u7ed5\u56db\u5927\u6838\u5fc3\u80fd\u529b\u7684\u52a1\u5b9e\u4ea4\u4ed8\u6a21\u5f0f',
    'Eligibility assessment': '\u5408\u683c\u6027\u8bc4\u4f30',
    'Delivery support for custom software, ERP implementation, workflow automation, and AI-powered internal or client-facing applications.': '\u4e3a\u5b9a\u5236\u8f6f\u4ef6\u3001ERP \u5b9e\u65bd\u3001\u5de5\u4f5c\u6d41\u81ea\u52a8\u5316\u4ee5\u53ca\u9762\u5411\u5185\u90e8\u6216\u5ba2\u6237\u7684 AI \u5e94\u7528\u63d0\u4f9b\u843d\u5730\u4ea4\u4ed8\u652f\u6301\u3002',
    'ERP implementation and integration': 'ERP \u5b9e\u65bd\u4e0e\u96c6\u6210',
    'We start with your commercial goal, current systems, and delivery constraints to define an execution path that fits the business.': '\u6211\u4eec\u4ece\u60a8\u7684\u5546\u4e1a\u76ee\u6807\u3001\u5f53\u524d\u7cfb\u7edf\u4e0e\u4ea4\u4ed8\u7ea6\u675f\u51fa\u53d1\uff0c\u8bbe\u8ba1\u7b26\u5408\u4e1a\u52a1\u5b9e\u9645\u7684\u6267\u884c\u8def\u5f84\u3002',
    'We provide practical support across analysis, planning, build coordination, documentation, and delivery oversight.': '\u6211\u4eec\u5728\u5206\u6790\u3001\u89c4\u5212\u3001\u5f00\u53d1\u534f\u8c03\u3001\u6587\u6863\u51c6\u5907\u4e0e\u4ea4\u4ed8\u7ba1\u63a7\u7b49\u73af\u8282\u63d0\u4f9b\u52a1\u5b9e\u652f\u6301\u3002',
    'Engagements are designed to leave you with clearer systems, stronger processes, and a roadmap for the next stage of growth.': '\u6211\u4eec\u7684\u5408\u4f5c\u4ee5\u53ef\u6301\u7eed\u6210\u6548\u4e3a\u76ee\u6807\uff0c\u8ba9\u60a8\u62e5\u6709\u66f4\u6e05\u6670\u7684\u7cfb\u7edf\u3001\u66f4\u5f3a\u7684\u6d41\u7a0b\u4ee5\u53ca\u4e0b\u4e00\u9636\u6bb5\u589e\u957f\u8def\u7ebf\u56fe\u3002',
    'We can help you determine whether your priority is funding recovery, software delivery, ERP modernization, AI enablement, or e-commerce expansion.': '\u6211\u4eec\u53ef\u4ee5\u5e2e\u60a8\u5224\u65ad\u5f53\u524d\u91cd\u70b9\u662f\u8d44\u52a9\u83b7\u53d6\u3001\u8f6f\u4ef6\u4ea4\u4ed8\u3001ERP \u5347\u7ea7\u3001AI \u80fd\u529b\u5efa\u8bbe\uff0c\u8fd8\u662f\u7535\u5546\u6269\u5f20\u3002',
    'We structure engagements around outcomes: recover funding, modernize operations, launch software, and build scalable digital commerce capabilities.': '\u6211\u4eec\u56f4\u7ed5\u7ed3\u679c\u6765\u8bbe\u8ba1\u5408\u4f5c\uff1a\u83b7\u53d6\u8d44\u52a9\u3001\u5347\u7ea7\u8fd0\u8425\u3001\u4e0a\u7ebf\u8f6f\u4ef6\uff0c\u5e76\u5efa\u7acb\u53ef\u6269\u5c55\u7684\u6570\u5b57\u7535\u5546\u80fd\u529b\u3002',
    'Aviation systems, defense technologies, space tech': '\u822a\u7a7a\u7cfb\u7edf\u3001\u56fd\u9632\u6280\u672f\u4e0e\u822a\u5929\u79d1\u6280',
    'Building technologies, civil engineering, materials': '\u5efa\u7b51\u79d1\u6280\u3001\u571f\u6728\u5de5\u7a0b\u4e0e\u6750\u6599\u6280\u672f',
    'Custom development, SaaS platforms, AI/ML applications': '\u5b9a\u5236\u5f00\u53d1\u3001SaaS \u5e73\u53f0\u4e0e AI/ML \u5e94\u7528',
    'Medical devices, pharmaceuticals, biotech research': '\u533b\u7597\u5668\u68b0\u3001\u5236\u836f\u4e0e\u751f\u7269\u6280\u672f\u7814\u7a76',
    'FinTech, blockchain, payment systems': '\u91d1\u878d\u79d1\u6280\u3001\u533a\u5757\u94fe\u4e0e\u652f\u4ed8\u7cfb\u7edf',
    'Food processing, AgTech, nutritional science': '\u98df\u54c1\u52a0\u5de5\u3001\u519c\u4e1a\u79d1\u6280\u4e0e\u8425\u517b\u79d1\u5b66',
    'Renewable energy, sustainability, environmental tech': '\u53ef\u518d\u751f\u80fd\u6e90\u3001\u53ef\u6301\u7eed\u53d1\u5c55\u4e0e\u73af\u5883\u79d1\u6280',
    'CPA Ontario': 'CPA Ontario',
    'PEO': 'PEO',
    'SR&ED Practitioners Alliance': 'SR&ED Practitioners Alliance',
    'Licensed financial advisors': '\u6301\u724c\u8d22\u52a1\u987e\u95ee',
    'Specialized training and certification': '\u4e13\u9879\u57f9\u8bad\u4e0e\u8ba4\u8bc1',
    'Technical evaluation specialists': '\u6280\u672f\u8bc4\u4f30\u4e13\u5bb6',
    'Our team has deep experience across technology, manufacturing, life sciences, and other innovation-driven sectors.': '\u6211\u4eec\u7684\u56e2\u961f\u5728\u79d1\u6280\u3001\u5236\u9020\u3001\u751f\u547d\u79d1\u5b66\u7b49\u521b\u65b0\u9a71\u52a8\u578b\u884c\u4e1a\u62e5\u6709\u6df1\u539a\u7ecf\u9a8c\u3002',
    'Our team includes CPAs, P.Engs, and technical specialists who collaborate to address both the financial and technical aspects of your claim.': '\u6211\u4eec\u7684\u56e2\u961f\u7531 CPA\u3001P.Eng \u4e0e\u6280\u672f\u4e13\u5bb6\u7ec4\u6210\uff0c\u53ef\u4ece\u8d22\u52a1\u548c\u6280\u672f\u4e24\u4e2a\u5c42\u9762\u534f\u540c\u652f\u6301\u60a8\u7684\u7533\u62a5\u3002',
    'Every claim we prepare is built to withstand CRA scrutiny. We provide complete audit defense support at no additional cost.': '\u6211\u4eec\u51c6\u5907\u7684\u6bcf\u4efd\u7533\u62a5\u90fd\u4ee5\u53ef\u7ecf\u53d7 CRA \u5ba1\u67e5\u4e3a\u6807\u51c6\uff0c\u5e76\u63d0\u4f9b\u65e0\u989d\u5916\u8d39\u7528\u7684\u5b8c\u6574\u5ba1\u6838\u5e94\u5bf9\u652f\u6301\u3002',
    'Our fee structure ensures we only succeed when you do. We\'re invested in maximizing your recovery while maintaining compliance.': '\u6211\u4eec\u7684\u8d39\u7528\u7ed3\u6784\u786e\u4fdd\u53ea\u6709\u5728\u60a8\u6210\u529f\u65f6\u6211\u4eec\u624d\u6210\u529f\uff0c\u5728\u4fdd\u6301\u5408\u89c4\u7684\u540c\u65f6\u6700\u5927\u5316\u60a8\u7684\u56de\u6536\u3002',
    'We assess eligibility across 50+ federal and provincial programs to ensure you\'re accessing every available funding opportunity.': '\u6211\u4eec\u4f1a\u5728 50+ \u4e2a\u8054\u90a6\u4e0e\u7701\u7ea7\u9879\u76ee\u4e2d\u8bc4\u4f30\u9002\u914d\u6027\uff0c\u786e\u4fdd\u60a8\u4e0d\u9519\u8fc7\u4efb\u4f55\u53ef\u7528\u7684\u8d44\u52a9\u673a\u4f1a\u3002',
    'We conduct a thorough review of your business priorities, operational needs, and growth plans to identify the most relevant advisory and implementation paths.': '\u6211\u4eec\u4f1a\u5168\u9762\u68b3\u7406\u60a8\u7684\u4e1a\u52a1\u91cd\u70b9\u3001\u8fd0\u8425\u9700\u6c42\u4e0e\u589e\u957f\u8ba1\u5212\uff0c\u786e\u5b9a\u6700\u5339\u914d\u7684\u54a8\u8be2\u4e0e\u5b9e\u65bd\u8def\u5f84\u3002',
    'We define the right service path, project scope, delivery sequence, and operating model based on your priorities and constraints.': '\u6211\u4eec\u4f1a\u57fa\u4e8e\u60a8\u7684\u4f18\u5148\u7ea7\u4e0e\u7ea6\u675f\u6761\u4ef6\uff0c\u786e\u5b9a\u5408\u9002\u7684\u670d\u52a1\u8def\u5f84\u3001\u9879\u76ee\u8303\u56f4\u3001\u4ea4\u4ed8\u987a\u5e8f\u4e0e\u8fd0\u4f5c\u6a21\u5f0f\u3002',
    'We move the work forward through application support, software delivery, ERP implementation, AI enablement, or channel launch execution.': '\u6211\u4eec\u901a\u8fc7\u7533\u8bf7\u652f\u6301\u3001\u8f6f\u4ef6\u4ea4\u4ed8\u3001ERP \u5b9e\u65bd\u3001AI \u80fd\u529b\u5efa\u8bbe\u6216\u6e20\u9053\u4e0a\u7ebf\u843d\u5730\u6765\u63a8\u8fdb\u9879\u76ee\u3002',
    'We help refine systems, processes, reporting, and next-step priorities so the work continues to generate value after delivery.': '\u6211\u4eec\u4f1a\u7ee7\u7eed\u4f18\u5316\u7cfb\u7edf\u3001\u6d41\u7a0b\u3001\u6c47\u62a5\u673a\u5236\u4e0e\u4e0b\u4e00\u6b65\u4f18\u5148\u4e8b\u9879\uff0c\u786e\u4fdd\u9879\u76ee\u5728\u4ea4\u4ed8\u540e\u4ecd\u80fd\u6301\u7eed\u521b\u9020\u4ef7\u503c\u3002',
    'We help businesses launch, scale, and optimize international online operations with end-to-end execution across Shopify, Amazon, marketing, compliance, and supply chain planning.': '\u6211\u4eec\u56f4\u7ed5 Shopify\u3001Amazon\u3001\u8425\u9500\u3001\u5408\u89c4\u4e0e\u4f9b\u5e94\u94fe\u89c4\u5212\u63d0\u4f9b\u7aef\u5230\u7aef\u843d\u5730\u652f\u6301\uff0c\u5e2e\u52a9\u4f01\u4e1a\u4e0a\u7ebf\u3001\u6269\u5f20\u5e76\u4f18\u5316\u56fd\u9645\u7ebf\u4e0a\u4e1a\u52a1\u3002',
    'We manage the submission process and provide comprehensive support through any CRA review or audit proceedings.': '\u6211\u4eec\u8d1f\u8d23\u63d0\u4ea4\u6d41\u7a0b\uff0c\u5e76\u5728 CRA \u5ba1\u67e5\u6216\u5ba1\u6838\u8fc7\u7a0b\u4e2d\u63d0\u4f9b\u5168\u9762\u652f\u6301\u3002',
    'We prepare detailed technical narratives and financial schedules that clearly demonstrate eligibility and support your claim.': '\u6211\u4eec\u51c6\u5907\u8be6\u7ec6\u7684\u6280\u672f\u53d9\u8ff0\u4e0e\u8d22\u52a1\u660e\u7ec6\uff0c\u6e05\u6670\u5c55\u793a\u5408\u683c\u6027\u5e76\u6709\u529b\u652f\u6491\u60a8\u7684\u7533\u62a5\u3002',
    'We support businesses with general software development, ERP implementation, and AI agent or application delivery for practical operational improvement.': '\u6211\u4eec\u901a\u8fc7\u901a\u7528\u8f6f\u4ef6\u5f00\u53d1\u3001ERP \u5b9e\u65bd\u4ee5\u53ca AI Agent \u6216 AI \u5e94\u7528\u4ea4\u4ed8\uff0c\u5e2e\u52a9\u4f01\u4e1a\u5b9e\u73b0\u52a1\u5b9e\u7684\u8fd0\u8425\u5347\u7ea7\u3002',
    'Our complimentary initial consultation provides a practical overview of the service paths that fit your business. We can assess funding priorities, technology initiatives, operating needs, and expansion goals in one discussion.': '\u6211\u4eec\u7684\u514d\u8d39\u521d\u6b65\u54a8\u8be2\u4f1a\u4e3a\u60a8\u63d0\u4f9b\u4e00\u4efd\u52a1\u5b9e\u7684\u670d\u52a1\u8def\u5f84\u6982\u89c8\uff0c\u53ef\u5728\u4e00\u6b21\u6c9f\u901a\u4e2d\u540c\u65f6\u8bc4\u4f30\u8d44\u52a9\u91cd\u70b9\u3001\u6280\u672f\u9879\u76ee\u3001\u8fd0\u8425\u9700\u6c42\u4e0e\u6269\u5f20\u76ee\u6807\u3002',
    'Whether you\u2019re planning a funding strategy, software initiative, ERP rollout, AI application, or e-commerce expansion, our team is happy to start the conversation.': '\u65e0\u8bba\u60a8\u6b63\u5728\u89c4\u5212\u8d44\u52a9\u7b56\u7565\u3001\u8f6f\u4ef6\u9879\u76ee\u3001ERP \u4e0a\u7ebf\u3001AI \u5e94\u7528\u8fd8\u662f\u7535\u5546\u6269\u5f20\uff0c\u6211\u4eec\u90fd\u4e50\u4e8e\u4e0e\u60a8\u5c55\u5f00\u6c9f\u901a\u3002',
    'Send us a brief note about your organization and current priorities, and we\u2019ll follow up to arrange a meeting at a time that works for you.': '\u8bf7\u7b80\u8981\u8bf4\u660e\u60a8\u7684\u516c\u53f8\u60c5\u51b5\u4e0e\u5f53\u524d\u91cd\u70b9\uff0c\u6211\u4eec\u4f1a\u5c3d\u5feb\u8ddf\u8fdb\u5e76\u5b89\u6392\u9002\u5408\u60a8\u7684\u4f1a\u8bae\u65f6\u95f4\u3002',
    'Serving clients across Canada and international growth markets.': '\u670d\u52a1\u8986\u76d6\u52a0\u62ff\u5927\u53ca\u56fd\u9645\u589e\u957f\u5e02\u573a\u5ba2\u6237\u3002',
    'Build, Integrate, and Modernize the Systems Your Business Depends On': '\u6784\u5efa\u3001\u96c6\u6210\u5e76\u5347\u7ea7\u60a8\u4e1a\u52a1\u6240\u4f9d\u8d56\u7684\u5173\u952e\u7cfb\u7edf',
    'A practical path from assessment to rollout': '\u4ece\u8bc4\u4f30\u5230\u4e0a\u7ebf\u7684\u52a1\u5b9e\u8def\u5f84',
    'What We Deliver': '\u6211\u4eec\u4ea4\u4ed8\u4ec0\u4e48',
    'Where this service fits': '\u8fd9\u9879\u670d\u52a1\u7684\u9002\u7528\u573a\u666f',
    'Core Service Areas': '\u6838\u5fc3\u670d\u52a1\u8303\u56f4',
    'General software development for internal tools, portals, and business applications': '\u9762\u5411\u5185\u90e8\u5de5\u5177\u3001\u95e8\u6237\u7ad9\u70b9\u4e0e\u4e1a\u52a1\u7cfb\u7edf\u7684\u901a\u7528\u8f6f\u4ef6\u5f00\u53d1',
    'ERP Delivery': 'ERP \u4ea4\u4ed8',
    'ERP implementation planning, workflow alignment, and rollout support': 'ERP \u5b9e\u65bd\u89c4\u5212\u3001\u6d41\u7a0b\u5bf9\u9f50\u4e0e\u4e0a\u7ebf\u652f\u6301',
    'AI Enablement': 'AI \u80fd\u529b\u5efa\u8bbe',
    'AI agent and AI application design for automation, service delivery, and productivity': '\u9762\u5411\u81ea\u52a8\u5316\u3001\u670d\u52a1\u4ea4\u4ed8\u4e0e\u6548\u7387\u63d0\u5347\u7684 AI Agent \u4e0e AI \u5e94\u7528\u8bbe\u8ba1',
    'Integration planning across existing systems, data flows, and business processes': '\u56f4\u7ed5\u73b0\u6709\u7cfb\u7edf\u3001\u6570\u636e\u6d41\u4e0e\u4e1a\u52a1\u6d41\u7a0b\u7684\u96c6\u6210\u89c4\u5212',
    'Typical Engagements': '\u5178\u578b\u5408\u4f5c\u65b9\u5f0f',
    'Engagements can focus on internal platforms, client-facing applications, ERP rollout and process alignment, or AI-enabled applications and agent workflows that reduce manual work.': '\u5408\u4f5c\u8303\u56f4\u53ef\u805a\u7126\u4e8e\u5185\u90e8\u5e73\u53f0\u3001\u5ba2\u6237\u7aef\u5e94\u7528\u3001ERP \u4e0a\u7ebf\u4e0e\u6d41\u7a0b\u5bf9\u9f50\uff0c\u6216\u8005\u80fd\u51cf\u5c11\u624b\u5de5\u5de5\u4f5c\u7684 AI \u5e94\u7528\u4e0e Agent \u6d41\u7a0b\u3002',
    'Our role can include solution planning, implementation coordination, business-process mapping, integration oversight, and delivery support across technical and operational stakeholders.': '\u6211\u4eec\u7684\u89d2\u8272\u53ef\u4ee5\u5305\u62ec\u89e3\u51b3\u65b9\u6848\u89c4\u5212\u3001\u5b9e\u65bd\u534f\u8c03\u3001\u4e1a\u52a1\u6d41\u7a0b\u68b3\u7406\u3001\u96c6\u6210\u7ba1\u63a7\uff0c\u4ee5\u53ca\u9762\u5411\u6280\u672f\u4e0e\u8fd0\u8425\u76f8\u5173\u65b9\u7684\u4ea4\u4ed8\u652f\u6301\u3002',
    'Execution support from concept through implementation': '\u4ece\u6982\u5ff5\u5230\u5b9e\u65bd\u7684\u5168\u7a0b\u6267\u884c\u652f\u6301',
    'Replace fragmented spreadsheets, disconnected workflows, or outdated internal systems with software that supports current operating needs.': '\u7528\u80fd\u652f\u6491\u5f53\u524d\u8fd0\u8425\u9700\u6c42\u7684\u8f6f\u4ef6\uff0c\u53d6\u4ee3\u96f6\u6563\u8868\u683c\u3001\u8131\u8282\u7684\u6d41\u7a0b\u6216\u8fc7\u65f6\u7684\u5185\u90e8\u7cfb\u7edf\u3002',
    'Support ERP selection, business-process readiness, implementation coordination, and post-launch adoption across finance and operations.': '\u5728 ERP \u9009\u578b\u3001\u4e1a\u52a1\u6d41\u7a0b\u51c6\u5907\u3001\u5b9e\u65bd\u534f\u8c03\u4ee5\u53ca\u4e0a\u7ebf\u540e\u7684\u8d22\u52a1\u4e0e\u8fd0\u8425\u91c7\u7528\u65b9\u9762\u63d0\u4f9b\u652f\u6301\u3002',
    'Identify repetitive workflows and high-value use cases where AI agents or AI applications can reduce cycle time and improve decision quality.': '\u8bc6\u522b\u91cd\u590d\u6027\u6d41\u7a0b\u4e0e\u9ad8\u4ef7\u503c\u573a\u666f\uff0c\u901a\u8fc7 AI Agent \u6216 AI \u5e94\u7528\u7f29\u77ed\u5468\u671f\u5e76\u63d0\u5347\u51b3\u7b56\u8d28\u91cf\u3002',
    'Modernization': '\u73b0\u4ee3\u5316',
    'Discuss Your Project': '\u6c9f\u901a\u60a8\u7684\u9879\u76ee',
    'Planning a software, ERP, or AI initiative?': '\u6b63\u5728\u89c4\u5212\u8f6f\u4ef6\u3001ERP \u6216 AI \u9879\u76ee\uff1f',
    'We can help scope the work, identify risks, and define an implementation path aligned to your business priorities.': '\u6211\u4eec\u53ef\u4ee5\u5e2e\u60a8\u786e\u5b9a\u5de5\u4f5c\u8303\u56f4\u3001\u8bc6\u522b\u98ce\u9669\uff0c\u5e76\u8bbe\u8ba1\u7b26\u5408\u4e1a\u52a1\u91cd\u70b9\u7684\u5b9e\u65bd\u8def\u5f84\u3002',
    'We help organizations plan and deliver software initiatives that need to move beyond strategy decks into real systems, integrations, and operating workflows.': '\u6211\u4eec\u5e2e\u52a9\u7ec4\u7ec7\u89c4\u5212\u5e76\u4ea4\u4ed8\u8f6f\u4ef6\u9879\u76ee\uff0c\u8ba9\u5b83\u4eec\u4ece PPT \u6218\u7565\u8d70\u5411\u771f\u6b63\u7684\u7cfb\u7edf\u3001\u96c6\u6210\u4e0e\u8fd0\u8425\u6d41\u7a0b\u3002',
    'Clarify goals, stakeholders, systems, and constraints.': '\u660e\u786e\u76ee\u6807\u3001\u76f8\u5173\u65b9\u3001\u7cfb\u7edf\u73b0\u72b6\u4e0e\u7ea6\u675f\u6761\u4ef6\u3002',
    'Design': '\u8bbe\u8ba1',
    'Define scope, process changes, integrations, and delivery priorities.': '\u786e\u5b9a\u8303\u56f4\u3001\u6d41\u7a0b\u53d8\u66f4\u3001\u96c6\u6210\u8981\u6c42\u4e0e\u4ea4\u4ed8\u4f18\u5148\u7ea7\u3002',
    'Coordinate build work, configure systems, and manage delivery risk.': '\u534f\u8c03\u5f00\u53d1\u5de5\u4f5c\uff0c\u914d\u7f6e\u7cfb\u7edf\uff0c\u5e76\u7ba1\u7406\u4ea4\u4ed8\u98ce\u9669\u3002',
    'Refine workflows, adoption, and operating KPIs after launch.': '\u5728\u4e0a\u7ebf\u540e\u6301\u7eed\u4f18\u5316\u6d41\u7a0b\u3001\u91c7\u7528\u60c5\u51b5\u4e0e\u8fd0\u8425 KPI\u3002',
    'Launch, Scale, and Optimize Your International Online Business': '\u542f\u52a8\u3001\u6269\u5f20\u5e76\u4f18\u5316\u60a8\u7684\u56fd\u9645\u7ebf\u4e0a\u4e1a\u52a1',
    'We provide an end-to-end solution for companies looking to build and grow their international e-commerce presence across major platforms like Shopify and Amazon.': '\u6211\u4eec\u4e3a\u5e0c\u671b\u5728 Shopify \u3001Amazon \u7b49\u4e3b\u6d41\u5e73\u53f0\u4e0a\u5efa\u7acb\u5e76\u58ee\u5927\u56fd\u9645\u7535\u5546\u4e1a\u52a1\u7684\u4f01\u4e1a\uff0c\u63d0\u4f9b\u7aef\u5230\u7aef\u89e3\u51b3\u65b9\u6848\u3002',
    'What We Do': '\u6211\u4eec\u505a\u4ec0\u4e48',
    'Built for companies entering or scaling online channels': '\u4e3a\u8fdb\u5165\u6216\u6269\u5f20\u7ebf\u4e0a\u6e20\u9053\u7684\u516c\u53f8\u800c\u8bbe',
    'Whether you are a manufacturer, brand owner, or distributor, we help you go from zero to fully operational across major platforms like Shopify and Amazon.': '\u65e0\u8bba\u60a8\u662f\u5236\u9020\u5546\u3001\u54c1\u724c\u65b9\u8fd8\u662f\u5206\u9500\u5546\uff0c\u6211\u4eec\u90fd\u53ef\u5e2e\u60a8\u5728 Shopify \u3001Amazon \u7b49\u4e3b\u6d41\u5e73\u53f0\u4e0a\u4ece 0 \u5230 1 \u5b8c\u6210\u4e0a\u7ebf\u4e0e\u8fd0\u8425\u3002',
    'Expanding into global markets can be complex, from platform setup and compliance to marketing and supply chain coordination. We provide a complete, end-to-end solution for companies looking to build and grow their international e-commerce presence.': '\u62d3\u5c55\u5168\u7403\u5e02\u573a\u5f80\u5f80\u975e\u5e38\u590d\u6742\uff0c\u4ece\u5e73\u53f0\u642d\u5efa\u3001\u5408\u89c4\u5904\u7406\u5230\u8425\u9500\u4e0e\u4f9b\u5e94\u94fe\u534f\u540c\u90fd\u9700\u8981\u7cfb\u7edf\u63a8\u8fdb\u3002\u6211\u4eec\u4e3a\u5e0c\u671b\u5efa\u7acb\u5e76\u53d1\u5c55\u56fd\u9645\u7535\u5546\u4e1a\u52a1\u7684\u4f01\u4e1a\u63d0\u4f9b\u5b8c\u6574\u7684\u7aef\u5230\u7aef\u89e3\u51b3\u65b9\u6848\u3002',
    'Our work covers planning, implementation, optimization, and the systems needed to support sustainable cross-border growth.': '\u6211\u4eec\u7684\u5de5\u4f5c\u6db5\u76d6\u89c4\u5212\u3001\u5b9e\u65bd\u3001\u4f18\u5316\uff0c\u4ee5\u53ca\u652f\u6491\u53ef\u6301\u7eed\u8de8\u5883\u589e\u957f\u6240\u9700\u7684\u7cfb\u7edf\u4e0e\u8fd0\u4f5c\u673a\u5236\u3002',
    'Service Modules': '\u670d\u52a1\u6a21\u5757',
    'Six areas of execution support': '\u516d\u5927\u6267\u884c\u652f\u6301\u6a21\u5757',
    'Platform Setup & Store Development': '\u5e73\u53f0\u642d\u5efa\u4e0e\u5e97\u94fa\u5f00\u53d1',
    'Shopify store design and development, Amazon Seller Central account setup, storefront optimization, payment gateway integration, and localization setup.': 'Shopify \u5e97\u94fa\u8bbe\u8ba1\u4e0e\u5f00\u53d1\uff0cAmazon Seller Central \u8d26\u53f7\u5f00\u901a\uff0c\u5e97\u94fa\u4f18\u5316\uff0c\u652f\u4ed8\u7f51\u5173\u96c6\u6210\u4e0e\u672c\u5730\u5316\u914d\u7f6e\u3002',
    'Product & SKU Strategy': '\u4ea7\u54c1\u4e0e SKU \u7b56\u7565',
    'SKU structure, product catalog planning, international positioning, listing optimization, high-converting product pages, and pricing strategy.': 'SKU \u7ed3\u6784\u8bbe\u8ba1\u3001\u4ea7\u54c1\u76ee\u5f55\u89c4\u5212\u3001\u56fd\u9645\u5e02\u573a\u5b9a\u4f4d\u3001\u5217\u8868\u4f18\u5316\u3001\u9ad8\u8f6c\u5316\u4ea7\u54c1\u9875\u9762\u4e0e\u5b9a\u4ef7\u7b56\u7565\u3002',
    'Digital Marketing & Growth Strategy': '\u6570\u5b57\u8425\u9500\u4e0e\u589e\u957f\u7b56\u7565',
    'Google Ads strategy, Amazon PPC setup and optimization, e-commerce SEO, conversion rate optimization, and customer acquisition and retention strategy.': 'Google Ads \u7b56\u7565\uff0cAmazon PPC \u642d\u5efa\u4e0e\u4f18\u5316\uff0c\u7535\u5546 SEO\uff0c\u8f6c\u5316\u7387\u4f18\u5316\uff0c\u4ee5\u53ca\u83b7\u5ba2\u4e0e\u7559\u5b58\u7b56\u7565\u3002',
    'Legal, Tax & Compliance': '\u6cd5\u52a1\u3001\u7a0e\u52a1\u4e0e\u5408\u89c4',
    'Business registration guidance, sales tax or VAT setup, marketplace compliance, platform regulations, and cross-border trade considerations.': '\u516c\u53f8\u6ce8\u518c\u6307\u5f15\uff0c\u9500\u552e\u7a0e\u6216 VAT \u914d\u7f6e\uff0c\u5e73\u53f0\u5408\u89c4\uff0c\u5e73\u53f0\u89c4\u5219\u4ee5\u53ca\u8de8\u5883\u8d38\u6613\u4e8b\u9879\u89c4\u5212\u3002',
    'Supply Chain & Operations': '\u4f9b\u5e94\u94fe\u4e0e\u8fd0\u8425',
    'Supplier sourcing, manufacturing coordination, logistics and fulfillment strategy, inventory planning, and cost optimization.': '\u4f9b\u5e94\u5546\u5f00\u53d1\uff0c\u751f\u4ea7\u534f\u540c\uff0c\u7269\u6d41\u4e0e\u5c65\u7ea6\u7b56\u7565\uff0c\u5e93\u5b58\u89c4\u5212\u4e0e\u6210\u672c\u4f18\u5316\u3002',
    'Branding & Content Development': '\u54c1\u724c\u4e0e\u5185\u5bb9\u5f00\u53d1',
    'Brand positioning, product storytelling, visual content direction, storefront design support, and marketing creatives or ad copy.': '\u54c1\u724c\u5b9a\u4f4d\uff0c\u4ea7\u54c1\u6545\u4e8b\u5305\u88c5\uff0c\u89c6\u89c9\u5185\u5bb9\u65b9\u5411\uff0c\u5e97\u94fa\u8bbe\u8ba1\u652f\u6301\uff0c\u4ee5\u53ca\u8425\u9500\u7d20\u6750\u6216\u5e7f\u544a\u6587\u6848\u3002',
    'Who This Is For': '\u9002\u5408\u54ea\u4e9b\u5ba2\u6237',
    'Overseas Companies Entering North America': '\u8fdb\u5165\u5317\u7f8e\u5e02\u573a\u7684\u6d77\u5916\u516c\u53f8',
    'Businesses that need local market execution support, platform setup, and operating guidance.': '\u9700\u8981\u672c\u5730\u5e02\u573a\u843d\u5730\u6267\u884c\u3001\u5e73\u53f0\u642d\u5efa\u4e0e\u8fd0\u8425\u6307\u5f15\u7684\u4f01\u4e1a\u3002',
    'Manufacturers Moving to DTC': '\u8f6c\u5411 DTC \u7684\u5236\u9020\u5546',
    'Companies transitioning from wholesale or traditional channels into direct-to-consumer operations.': '\u4ece\u6279\u53d1\u6216\u4f20\u7edf\u6e20\u9053\u8f6c\u5411\u76f4\u63a5\u9762\u5411\u6d88\u8d39\u8005\u8fd0\u8425\u7684\u516c\u53f8\u3002',
    'Brands Expanding from Offline to Online': '\u4ece\u7ebf\u4e0b\u5411\u7ebf\u4e0a\u6269\u5f20\u7684\u54c1\u724c',
    'Organizations launching digital sales channels for the first time and needing coordinated implementation support.': '\u9996\u6b21\u5f00\u5c55\u6570\u5b57\u9500\u552e\u6e20\u9053\uff0c\u9700\u8981\u534f\u540c\u843d\u5730\u652f\u6301\u7684\u7ec4\u7ec7\u3002',
    'Teams New to Shopify or Amazon': '\u521d\u6b21\u4f7f\u7528 Shopify \u6216 Amazon \u7684\u56e2\u961f',
    'Businesses that need a practical partner to reduce setup risk and accelerate launch readiness.': '\u9700\u8981\u4e00\u4e2a\u52a1\u5b9e\u5408\u4f5c\u65b9\u6765\u964d\u4f4e\u642d\u5efa\u98ce\u9669\u3001\u52a0\u5feb\u4e0a\u7ebf\u51c6\u5907\u7684\u4f01\u4e1a\u3002',
    'A turnkey path from zero to fully operational': '\u4ece 0 \u5230\u5b8c\u6574\u8fd0\u8425\u7684\u4e00\u7ad9\u5f0f\u8def\u5f84',
    'From assessment to ongoing optimization': '\u4ece\u8bc4\u4f30\u5230\u6301\u7eed\u4f18\u5316',
    'Understand your product, market, and goals.': '\u5148\u7406\u89e3\u60a8\u7684\u4ea7\u54c1\u3001\u5e02\u573a\u4e0e\u76ee\u6807\u3002',
    'Strategy': '\u7b56\u7565',
    'Build a customized go-to-market plan.': '\u5236\u5b9a\u5b9a\u5236\u5316\u7684\u5e02\u573a\u8fdb\u5165\u8ba1\u5212\u3002',
    'Grow': '\u589e\u957f',
    'Continuously improve performance and ROI.': '\u6301\u7eed\u63d0\u5347\u4e1a\u7ee9\u4e0e ROI\u3002',
    'Why Work With Us': '\u4e3a\u4ec0\u4e48\u4e0e\u6211\u4eec\u5408\u4f5c',
    'We bring end-to-end execution, cross-border market understanding, technology and business integration, and a results-driven focus on revenue growth and operational efficiency.': '\u6211\u4eec\u63d0\u4f9b\u7aef\u5230\u7aef\u7684\u6267\u884c\u80fd\u529b\uff0c\u5177\u5907\u8de8\u5883\u5e02\u573a\u7406\u89e3\u3001\u6280\u672f\u4e0e\u4e1a\u52a1\u534f\u540c\u80fd\u529b\uff0c\u5e76\u4ee5\u6536\u5165\u589e\u957f\u4e0e\u8fd0\u8425\u6548\u7387\u4e3a\u5bfc\u5411\u3002',
    'Flexible Engagement Models': '\u7075\u6d3b\u7684\u5408\u4f5c\u6a21\u5f0f',
    'We can support one-time setup packages, monthly management and optimization, or revenue-sharing and performance-based structures depending on the engagement.': '\u6839\u636e\u5408\u4f5c\u65b9\u5f0f\uff0c\u6211\u4eec\u53ef\u63d0\u4f9b\u4e00\u6b21\u6027\u642d\u5efa\u670d\u52a1\uff0c\u6309\u6708\u7ba1\u7406\u4e0e\u4f18\u5316\uff0c\u6216\u6536\u5165\u5206\u6210/\u7ee9\u6548\u5bfc\u5411\u7ed3\u6784\u3002',
    'Execution Scope': '\u6267\u884c\u8303\u56f4',
    'The service can extend from store launch and channel setup to growth campaigns, compliance readiness, fulfillment planning, and ongoing optimization.': '\u670d\u52a1\u53ef\u4ece\u5e97\u94fa\u4e0a\u7ebf\u4e0e\u6e20\u9053\u642d\u5efa\uff0c\u5ef6\u4f38\u5230\u589e\u957f\u6295\u653e\u3001\u5408\u89c4\u51c6\u5907\u3001\u5c65\u7ea6\u89c4\u5212\u4e0e\u6301\u7eed\u4f18\u5316\u3002',
    'Ready to Expand Globally?': '\u51c6\u5907\u5f00\u59cb\u5168\u7403\u62d3\u5c55\u4e86\u5417\uff1f',
    'Build a scalable, compliant, high-performing e-commerce business': '\u6784\u5efa\u53ef\u6269\u5c55\u3001\u5408\u89c4\u4e14\u9ad8\u6548\u7684\u7535\u5546\u4e1a\u52a1',
    'Let us help you launch, manage, and optimize your international online business with a practical end-to-end execution model.': '\u8ba9\u6211\u4eec\u4ee5\u52a1\u5b9e\u7684\u7aef\u5230\u7aef\u843d\u5730\u6a21\u5f0f\uff0c\u5e2e\u52a9\u60a8\u542f\u52a8\u3001\u7ba1\u7406\u5e76\u4f18\u5316\u56fd\u9645\u7ebf\u4e0a\u4e1a\u52a1\u3002',
    'Understanding SR&ED': '\u4e86\u89e3 SR&ED',
    'What is the SR&ED Program?': 'SR&ED \u9879\u76ee\u662f\u4ec0\u4e48\uff1f',
    'Claim Preparation & Filing': '\u7533\u62a5\u51c6\u5907\u4e0e\u63d0\u4ea4',
    'Government Grants & Funding Programs': '\u653f\u5e9c\u8865\u52a9\u4e0e\u8d44\u52a9\u9879\u76ee',
    'Comprehensive Funding Strategy': '\u5168\u9762\u8d44\u52a9\u7b56\u7565',
    'Repayable contributions for agriculture and agri-food sector innovation projects.': '\u9762\u5411\u519c\u4e1a\u4e0e\u98df\u54c1\u52a0\u5de5\u9886\u57df\u521b\u65b0\u9879\u76ee\u7684\u53ef\u507f\u8fd8\u8d44\u52a9\u3002',
    'Explore Government Funding Articles': '\u6d4f\u89c8\u653f\u5e9c\u8d44\u52a9\u76f8\u5173\u6587\u7ae0',
    'Discover Your Funding Opportunities': '\u53d1\u73b0\u9002\u5408\u60a8\u7684\u8d44\u52a9\u673a\u4f1a',
    'Contact us for a complimentary funding assessment. We\'ll identify all programs you may qualify for and outline a strategy to maximize your funding.': '\u8054\u7cfb\u6211\u4eec\u83b7\u53d6\u514d\u8d39\u8d44\u52a9\u8bc4\u4f30\uff0c\u6211\u4eec\u4f1a\u5e2e\u60a8\u68b3\u7406\u6240\u6709\u53ef\u80fd\u7b26\u5408\u7533\u8bf7\u6761\u4ef6\u7684\u9879\u76ee\uff0c\u5e76\u63d0\u51fa\u6700\u5927\u5316\u83b7\u53d6\u8d44\u91d1\u7684\u7b56\u7565\u3002',
    'Global E-Commerce': '\u5168\u7403\u7535\u5546',
    'SR&ED Tax Credit Advisory': 'SR&ED \u7a0e\u6536\u62b5\u514d\u54a8\u8be2',
    'The Scientific Research and Experimental Development program offers substantial tax incentives for qualifying R&D activities. Our technical and financial experts work together to identify eligible projects, document technological advancements, and prepare comprehensive claims that maximize your benefit.': 'Scientific Research and Experimental Development\uff08SR&ED\uff09\u9879\u76ee\u4e3a\u7b26\u5408\u6761\u4ef6\u7684\u7814\u53d1\u6d3b\u52a8\u63d0\u4f9b\u53ef\u89c2\u7684\u7a0e\u52a1\u6fc0\u52b1\u3002\u6211\u4eec\u7684\u6280\u672f\u4e0e\u8d22\u52a1\u4e13\u5bb6\u4f1a\u534f\u540c\u8bc6\u522b\u5408\u683c\u9879\u76ee\uff0c\u8bb0\u5f55\u6280\u672f\u8fdb\u5c55\uff0c\u5e76\u51c6\u5907\u6700\u5927\u5316\u6536\u76ca\u7684\u5b8c\u6574\u7533\u62a5\u6750\u6599\u3002',
    'Beyond SR&ED, numerous federal and provincial programs offer grants, contributions, and subsidies for Canadian businesses. We identify applicable programs based on your business activities and prepare compelling applications that meet rigorous evaluation criteria.': '\u9664\u4e86 SR&ED \u4e4b\u5916\uff0c\u8fd8\u6709\u8bb8\u591a\u8054\u90a6\u548c\u5404\u7701\u9879\u76ee\u4e3a\u52a0\u62ff\u5927\u4f01\u4e1a\u63d0\u4f9b\u8865\u52a9\u3001\u914d\u5957\u8d44\u91d1\u548c\u8d44\u52a9\u3002\u6211\u4eec\u4f1a\u6839\u636e\u60a8\u7684\u4e1a\u52a1\u60c5\u51b5\u7b5b\u9009\u9002\u7528\u9879\u76ee\uff0c\u5e76\u51c6\u5907\u7b26\u5408\u4e25\u683c\u8bc4\u5ba1\u6807\u51c6\u7684\u9ad8\u8d28\u91cf\u7533\u8bf7\u6750\u6599\u3002',
    'Our technical team evaluates project eligibility and quantifies eligible expenditures to develop a comprehensive claim strategy.': '\u6211\u4eec\u7684\u6280\u672f\u56e2\u961f\u4f1a\u8bc4\u4f30\u9879\u76ee\u5408\u683c\u6027\uff0c\u6838\u7b97\u53ef\u7533\u62a5\u652f\u51fa\uff0c\u5e76\u5236\u5b9a\u5b8c\u6574\u7684\u7533\u62a5\u7b56\u7565\u3002',
    'Process innovation, automation, materials development': '\u6d41\u7a0b\u521b\u65b0\u3001\u81ea\u52a8\u5316\u4e0e\u6750\u6599\u5f00\u53d1',
    'SR&ED • IRAP • CanExport • FedDev Ontario': 'SR&ED \u2022 IRAP \u2022 CanExport \u2022 FedDev Ontario',
    'AI agents and applications': 'AI Agent \u4e0e AI \u5e94\u7528',
    'Application support': '\u7533\u8bf7\u652f\u6301',
    'Audit support': '\u5ba1\u6838\u652f\u6301',
    'Claim preparation': '\u7533\u62a5\u51c6\u5907',
    'Custom application delivery': '\u5b9a\u5236\u5e94\u7528\u4ea4\u4ed8',
    'End-to-end support for international online business across Shopify, Amazon, product strategy, growth marketing, compliance, and operations.': '\u56f4\u7ed5 Shopify\u3001Amazon\u3001\u4ea7\u54c1\u7b56\u7565\u3001\u589e\u957f\u8425\u9500\u3001\u5408\u89c4\u4e0e\u8fd0\u8425\uff0c\u4e3a\u56fd\u9645\u7ebf\u4e0a\u4e1a\u52a1\u63d0\u4f9b\u7aef\u5230\u7aef\u652f\u6301\u3002',
    'Funding strategy': '\u8d44\u52a9\u7b56\u7565',
    'Marketing, compliance, and fulfillment planning': '\u8425\u9500\u3001\u5408\u89c4\u4e0e\u5c65\u7ea6\u89c4\u5212',
    'Product, SKU, and pricing strategy': '\u4ea7\u54c1\u3001SKU \u4e0e\u5b9a\u4ef7\u7b56\u7565',
    'Program mapping': '\u9879\u76ee\u6620\u5c04\u5206\u6790',
    'Shopify and Amazon setup': 'Shopify \u4e0e Amazon \u642d\u5efa',
    'Support for grants, export programs, innovation incentives, and application packages aligned to program criteria.': '\u9488\u5bf9\u8865\u52a9\u3001\u51fa\u53e3\u9879\u76ee\u3001\u521b\u65b0\u6fc0\u52b1\u53ca\u7b26\u5408\u7533\u62a5\u6807\u51c6\u7684\u7533\u8bf7\u6750\u6599\u5305\u63d0\u4f9b\u652f\u6301\u3002',
    'Technical and financial support for SR&ED claims, documentation strategy, and CRA-ready compliance.': '\u4e3a SR&ED \u7533\u62a5\u3001\u6587\u6863\u7b56\u7565\u4e0e CRA \u5ba1\u6838\u51c6\u5907\u63d0\u4f9b\u6280\u672f\u4e0e\u8d22\u52a1\u652f\u6301\u3002',
    'Engagement Model': '\u5408\u4f5c\u6a21\u5f0f',
    'Amazon Seller Central account setup': 'Amazon Seller Central \u8d26\u53f7\u5f00\u901a',
    'Execute platform setup and operations.': '\u6267\u884c\u5e73\u53f0\u642d\u5efa\u4e0e\u8fd0\u8425\u843d\u5730\u3002',
    'Integrated product, marketing, compliance, and operations execution': '\u4ea7\u54c1\u3001\u8425\u9500\u3001\u5408\u89c4\u4e0e\u8fd0\u8425\u4e00\u4f53\u5316\u6267\u884c',
    'Shopify store design and development': 'Shopify \u5e97\u94fa\u8bbe\u8ba1\u4e0e\u5f00\u53d1',
    'Storefront optimization, payments, localization, and multi-currency setup': '\u5e97\u94fa\u4f18\u5316\u3001\u652f\u4ed8\u914d\u7f6e\u3001\u672c\u5730\u5316\u4e0e\u591a\u5e01\u79cd\u8bbe\u7f6e',
    'Comprehensive Claim Support': '\u5168\u9762\u7533\u62a5\u652f\u6301',
    'How We Work With You': '\u6211\u4eec\u5982\u4f55\u4e0e\u60a8\u5408\u4f5c',
    'Our Process': '\u6211\u4eec\u7684\u6d41\u7a0b',
    'Our SR&ED Services': '\u6211\u4eec\u7684 SR&ED \u670d\u52a1',
    'Ready to Maximize Your SR&ED Claim?': '\u51c6\u5907\u6700\u5927\u5316\u60a8\u7684 SR&ED \u7533\u62a5\u4ef7\u503c\u4e86\u5417\uff1f',
    'Frequently Asked Questions': '\u5e38\u89c1\u95ee\u9898',
    'What Activities Qualify?': '\u54ea\u4e9b\u6d3b\u52a8\u7b26\u5408\u7533\u62a5\u6761\u4ef6\uff1f',
    'What Costs Can You Claim?': '\u54ea\u4e9b\u6210\u672c\u53ef\u4ee5\u7533\u62a5\uff1f',
    'What happens if my claim is audited?': '\u5982\u679c\u7533\u62a5\u88ab\u5ba1\u6838\u4f1a\u53d1\u751f\u4ec0\u4e48\uff1f',
    'What industries qualify for SR&ED?': '\u54ea\u4e9b\u884c\u4e1a\u53ef\u4ee5\u7533\u8bf7 SR&ED\uff1f',
    'How much does your service cost?': '\u4f60\u4eec\u7684\u670d\u52a1\u600e\u4e48\u6536\u8d39\uff1f',
    'Can I claim for work done in previous years?': '\u4ee5\u5f80\u5e74\u5ea6\u7684\u5de5\u4f5c\u53ef\u4ee5\u8865\u7533\u5417\uff1f',
    'Canada\'s largest R&D incentive program offers significant tax credits for qualifying activities. We help you maximize your claim while ensuring full CRA compliance.': '\u4f5c\u4e3a\u52a0\u62ff\u5927\u6700\u5927\u7684\u7814\u53d1\u6fc0\u52b1\u9879\u76ee\uff0cSR&ED \u4e3a\u7b26\u5408\u6761\u4ef6\u7684\u6d3b\u52a8\u63d0\u4f9b\u91cd\u8981\u7a0e\u6536\u62b5\u514d\u3002\u6211\u4eec\u5e2e\u52a9\u60a8\u5728\u786e\u4fdd CRA \u5408\u89c4\u7684\u540c\u65f6\u6700\u5927\u5316\u7533\u62a5\u4ef7\u503c\u3002',
    'From initial assessment to audit defense, we provide end-to-end support to maximize your SR&ED benefit.': '\u4ece\u521d\u6b65\u8bc4\u4f30\u5230\u5ba1\u6838\u5e94\u5bf9\uff0c\u6211\u4eec\u63d0\u4f9b\u7aef\u5230\u7aef\u652f\u6301\uff0c\u6700\u5927\u5316\u60a8\u7684 SR&ED \u6536\u76ca\u3002',
    'Contact us for a complimentary consultation. We\'ll assess your R&D activities and provide a clear picture of your potential benefit.': '\u8054\u7cfb\u6211\u4eec\u83b7\u53d6\u514d\u8d39\u54a8\u8be2\uff0c\u6211\u4eec\u4f1a\u8bc4\u4f30\u60a8\u7684\u7814\u53d1\u6d3b\u52a8\uff0c\u5e76\u6e05\u6670\u8bf4\u660e\u60a8\u53ef\u80fd\u83b7\u5f97\u7684\u6536\u76ca\u3002',
    'Eligibility Assessment': '\u5408\u683c\u6027\u8bc4\u4f30',
    'Documentation & Analysis': '\u6587\u6863\u51c6\u5907\u4e0e\u5206\u6790',
    'Financial Analysis': '\u8d22\u52a1\u5206\u6790',
    'Audit Defense': '\u5ba1\u6838\u5e94\u5bf9',
    'Initial Consultation': '\u521d\u6b65\u54a8\u8be2',
    'Project Interviews': '\u9879\u76ee\u8bbf\u8c08',
    'Review & Submission': '\u590d\u6838\u4e0e\u63d0\u4ea4',
    'CRA Liaison': 'CRA \u6c9f\u901a\u534f\u8c03',
    'CRA Processing': 'CRA \u5ba1\u7406',
    'Government Grants & Funding Programs': '\u653f\u5e9c\u8865\u52a9\u4e0e\u8d44\u52a9\u9879\u76ee',
    'Programs Tracked': '\u8ddf\u8e2a\u9879\u76ee\u6570',
    'Featured Programs': '\u91cd\u70b9\u9879\u76ee',
    'Our team prepares compelling applications that clearly articulate your project\'s alignment with program objectives, increasing your chances of approval and maximizing your funding.': '\u6211\u4eec\u7684\u56e2\u961f\u4f1a\u51c6\u5907\u6709\u8bf4\u670d\u529b\u7684\u7533\u8bf7\u6750\u6599\uff0c\u6e05\u6670\u9610\u660e\u60a8\u7684\u9879\u76ee\u5982\u4f55\u7b26\u5408\u9879\u76ee\u76ee\u6807\uff0c\u4ece\u800c\u63d0\u5347\u901a\u8fc7\u6982\u7387\u5e76\u6700\u5927\u5316\u8d44\u52a9\u83b7\u53d6\u3002',
    'At Henderson Consulting, we take a comprehensive approach to funding strategy. Rather than focusing on a single program, we assess your business activities against our database of 50+ programs to identify all opportunities you may qualify for.': '\u5728 Henderson Consulting\uff0c\u6211\u4eec\u5bf9\u8d44\u52a9\u7b56\u7565\u91c7\u53d6\u5168\u9762\u65b9\u6cd5\u3002\u6211\u4eec\u4e0d\u53ea\u5173\u6ce8\u5355\u4e00\u9879\u76ee\uff0c\u800c\u662f\u6839\u636e 50+\u4e2a\u9879\u76ee\u6570\u636e\u5e93\u5bf9\u7167\u60a8\u7684\u4e1a\u52a1\u60c5\u51b5\uff0c\u8bc6\u522b\u6240\u6709\u53ef\u80fd\u7b26\u5408\u6761\u4ef6\u7684\u673a\u4f1a\u3002',
    'Beyond SR&ED, numerous federal and provincial programs offer grants, contributions, and subsidies. We help you identify and access every program you qualify for.': '\u9664\u4e86 SR&ED\uff0c\u8fd8\u6709\u8bb8\u591a\u8054\u90a6\u548c\u5404\u7701\u9879\u76ee\u63d0\u4f9b\u8865\u52a9\u3001\u914d\u5957\u8d44\u91d1\u548c\u8d44\u52a9\u3002\u6211\u4eec\u5e2e\u52a9\u60a8\u8bc6\u522b\u5e76\u83b7\u53d6\u6240\u6709\u7b26\u5408\u6761\u4ef6\u7684\u9879\u76ee\u3002',
    'Browse our curated collection of funding program guides, eligibility requirements, and application tips.': '\u6d4f\u89c8\u6211\u4eec\u7cbe\u9009\u7684\u8d44\u52a9\u9879\u76ee\u6307\u5357\u3001\u7533\u8bf7\u6761\u4ef6\u8bf4\u660e\u4e0e\u7533\u8bf7\u6280\u5de7\u3002',
    'Funding Resources': '\u8d44\u52a9\u8d44\u6e90',
    'No resources found matching your search. Try different keywords.': '\u672a\u627e\u5230\u4e0e\u60a8\u641c\u7d22\u76f8\u5339\u914d\u7684\u8d44\u6e90\uff0c\u8bf7\u5c1d\u8bd5\u5176\u4ed6\u5173\u952e\u8bcd\u3002',
    'Read More': '\u9605\u8bfb\u66f4\u591a',
    'Henderson Consulting & Associates supports clients across funding strategy, software delivery, ERP transformation, AI applications, and global e-commerce execution.': 'Henderson Consulting & Associates \u4e3a\u5ba2\u6237\u63d0\u4f9b\u878d\u8d44\u7b56\u7565\u3001\u8f6f\u4ef6\u4ea4\u4ed8\u3001ERP \u5347\u7ea7\u3001AI \u5e94\u7528\u4e0e\u5168\u7403\u7535\u5546\u843d\u5730\u652f\u6301\u3002',
    'A comprehensive guide to the Scientific Research and Experimental Development tax incentive program.': '\u4e00\u4efd\u5173\u4e8e Scientific Research and Experimental Development \u7a0e\u52a1\u6fc0\u52b1\u9879\u76ee\u7684\u5168\u9762\u6307\u5357\u3002',
    'Additional Programs': '\u5176\u4ed6\u9879\u76ee',
    'Application Preparation': '\u7533\u8bf7\u51c6\u5907',
    'Best For': '\u9002\u7528\u5bf9\u8c61',
    'Funding Amount': '\u8d44\u52a9\u989d\u5ea6',
    'Eligible Costs': '\u7b26\u5408\u6761\u4ef6\u7684\u6210\u672c',
    'Credit Rate': '\u62b5\u514d\u6bd4\u4f8b',
    'Ongoing Support': '\u540e\u7eed\u652f\u6301',
    'FAQ': '\u5e38\u89c1\u95ee\u9898'
  };

  // Key-based i18n dictionary (preferred). Existing text-matching translations remain as fallback.
  // Add keys gradually to HTML using: data-i18n="some.key"
  window.__HENDERSON_I18N__ = window.__HENDERSON_I18N__ || {
    en: {
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.funding': 'Funding Programs',
      'nav.industries': 'Industries',
      'nav.blogs': 'SR&ED Knowledge',
      'cta.schedule': 'Schedule a Consultation',

      'footer.services': 'Services',
      'footer.company': 'Company',
      'footer.services_overview': 'Services Overview',
      'footer.sred': 'SR&ED Advisory',
      'footer.software': 'Software Development, ERP & AI',
      'footer.ecommerce': 'Global E-Commerce',
      'footer.funding': 'Funding Programs',
      'footer.industries': 'Industries',
      'footer.about': 'About Us',
      'footer.blogs': 'SR&ED Knowledge',
      'footer.contact': 'Contact',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',
      'footer.tagline': 'Funding Advisory \u2022 Software \u2022 ERP \u2022 AI \u2022 E-Commerce',

      'funding.resources.search_placeholder': 'Search funding resources...',

      'funding.hero.kicker': 'Funding Programs',
      'funding.hero.title': 'Government Grants & Funding Programs',
      'funding.hero.subtitle': 'Beyond SR&ED, numerous federal and provincial programs offer grants, contributions, and subsidies. We help you identify and access every program you qualify for.',

      'funding.overview.kicker': 'Our Approach',
      'funding.overview.title': 'Comprehensive Funding Strategy',
      'funding.overview.p1': 'The Canadian government offers over 1,500 funding programs across federal, provincial, and regional agencies. Navigating this landscape requires specialized knowledge of program requirements, application processes, and evaluation criteria.',
      'funding.overview.p2': 'At Henderson Consulting, we take a comprehensive approach to funding strategy. Rather than focusing on a single program, we assess your business activities against our database of 50+ programs to identify all opportunities you may qualify for.',
      'funding.overview.p3': "Our team prepares compelling applications that clearly articulate your project's alignment with program objectives, increasing your chances of approval and maximizing your funding.",

      'funding.stats.programs_tracked': 'Programs Tracked',
      'funding.stats.approval_rate': 'Approval Rate',
      'funding.stats.funding_secured': 'Funding Secured',
      'funding.stats.years_experience': 'Years Experience',

      'funding.categories.kicker': 'Program Categories',
      'funding.categories.title': 'Types of Funding Available',
      'funding.categories.nonrepayable.title': 'Non-Repayable Grants',
      'funding.categories.nonrepayable.desc': 'Direct funding that does not need to be repaid. Typically requires project completion and reporting but offers the most favorable terms.',
      'funding.categories.taxcredits.title': 'Tax Credits & Incentives',
      'funding.categories.taxcredits.desc': 'Federal and provincial tax credits that reduce your tax liability or provide refundable credits, including SR&ED and digital media tax credits.',
      'funding.categories.repayable.title': 'Repayable Contributions',
      'funding.categories.repayable.desc': 'Government-backed loans and contributions with favorable terms, including low or no interest and flexible repayment conditions.',

      'funding.featured.kicker': 'Featured Programs',
      'funding.featured.title': 'Key Funding Programs We Support',

      'funding.program.label.funding_amount': 'Funding Amount',
      'funding.program.label.eligible_costs': 'Eligible Costs',
      'funding.program.label.best_for': 'Best For',
      'funding.program.label.credit_rate': 'Credit Rate',

      'funding.program.irap.desc': 'NRC-IRAP provides financial support and advisory services to help Canadian SMEs increase their innovation capacity and commercialize technologies. The program offers contributions for R&D projects, youth employment, and access to technical and business expertise.',
      'funding.program.canexport.desc': 'CanExport provides direct financial assistance to Canadian SMEs seeking to develop new export opportunities and markets. The program supports international market development activities including market research, trade shows, and business travel.',
      'funding.program.feddev.desc': 'Federal Economic Development Agency for Southern Ontario supports economic growth and diversification through various programs including the Regional Innovation Ecosystem program and Business Scale-up and Productivity initiative.',
      'funding.program.oidmtc.desc': 'The OIDMTC provides a refundable tax credit for eligible corporations that develop interactive digital media products in Ontario. The credit applies to qualifying labour expenditures and marketing and distribution expenses.',

      'funding.additional.kicker': 'Additional Programs',
      'funding.additional.title': 'Other Programs We Support',
      'funding.additional.sif.desc': 'Large-scale R&D and commercialization projects',
      'funding.additional.cjg.desc': 'Training and skills development funding',
      'funding.additional.sdtc.desc': 'Clean technology development and demonstration',
      'funding.additional.film.desc': 'Production services and labour credits',
      'funding.additional.wes.desc': 'Support for women-owned businesses',
      'funding.additional.bdc.desc': 'Financing and advisory services',
      'funding.additional.edc.desc': 'Export financing and insurance',
      'funding.additional.provincial.desc': 'Province-specific R&D incentives',
      'funding.additional.agri.desc': 'Agriculture and agri-food innovation',

      'funding.process.kicker': 'Our Process',
      'funding.process.title': 'How We Help You Access Funding',
      'funding.process.step1.title': 'Funding Assessment',
      'funding.process.step1.desc': 'We review your business activities and growth plans to identify all applicable funding programs.',
      'funding.process.step2.title': 'Strategy Development',
      'funding.process.step2.desc': 'We develop a prioritized funding strategy based on program fit, timing, and probability of success.',
      'funding.process.step3.title': 'Application Preparation',
      'funding.process.step3.desc': 'We prepare comprehensive applications with compelling narratives and accurate financial projections.',
      'funding.process.step4.title': 'Ongoing Support',
      'funding.process.step4.desc': 'We manage the submission process and support you through evaluation, approval, and compliance.',

      'funding.resources.kicker': 'Funding Resources',
      'funding.resources.title': 'Explore Government Funding Articles',
      'funding.resources.subtitle': 'Browse our curated collection of funding program guides, eligibility requirements, and application tips.',
      'funding.resources.no_results': 'No resources found matching your search. Try different keywords.',
      'funding.resources.read_more': 'Read More',

      'funding.cta.title': 'Discover Your Funding Opportunities',
      'funding.cta.subtitle': "Contact us for a complimentary funding assessment. We'll identify all programs you may qualify for and outline a strategy to maximize your funding.",

      // Home page (index)
      'home.hero.kicker': 'Funding, Technology, and Growth Advisory',
      'home.hero.title': 'Strategic Support for SR&ED Funding, Software, ERP, AI, and Global E-Commerce',
      'home.hero.subtitle': 'We help businesses secure funding, deliver software initiatives, implement ERP systems, build AI applications, and expand through global e-commerce with practical execution support.',
      'home.hero.services': 'Our Services',

      'home.cred.funding_secured': 'Funding Secured',
      'home.cred.approval_rate': 'Approval Rate',
      'home.cred.years_experience': 'Years Experience',
      'home.cred.clients_served': 'Clients Served',

      'home.about.kicker': 'About Our Firm',
      'home.about.title': 'A Trusted Partner for Growth, Technology, and Expansion',
      'home.about.p1': 'Henderson Consulting & Associates is an advisory and implementation firm supporting businesses across funding strategy, software delivery, ERP implementation, AI applications, and global e-commerce growth.',
      'home.about.p2': 'Our team combines financial, operational, and technical perspectives to support clients through complex initiatives that require both strategic planning and practical execution.',
      'home.about.p3': 'We take a practical, outcome-driven approach to each engagement, whether the priority is recovering available incentives, launching new systems, or expanding into new markets.',
      'home.about.cta': 'Learn More About Our Team',

      'home.services.kicker': 'Our Services',
      'home.services.title': 'A Broader Service Platform',
      'home.services.subtitle': 'Our service structure now covers funding recovery, technology implementation, operational modernization, and digital commerce execution.',

      'home.cards.sred.title': 'SR&ED Tax Credit Advisory',
      'home.cards.sred.desc': 'The Scientific Research and Experimental Development program offers substantial tax incentives for qualifying R&D activities. Our technical and financial experts work together to identify eligible projects, document technological advancements, and prepare comprehensive claims that maximize your benefit.',
      'home.cards.sred.b1': 'Technical eligibility assessment',
      'home.cards.sred.b2': 'Project documentation and claim preparation',
      'home.cards.sred.b3': 'CRA audit support and defense',
      'home.cards.sred.b4': 'Provincial tax credit coordination',

      'home.cards.funding.title': 'Government Funding Programs',
      'home.cards.funding.desc': 'Beyond SR&ED, numerous federal and provincial programs offer grants, contributions, and subsidies for Canadian businesses. We identify applicable programs based on your business activities and prepare compelling applications that meet rigorous evaluation criteria.',
      'home.cards.funding.b1': 'IRAP and NRC programs',
      'home.cards.funding.b2': 'CanExport and trade funding',
      'home.cards.funding.b3': 'Digital media and film tax credits',
      'home.cards.funding.b4': 'Provincial innovation incentives',

      'home.cards.software.title': 'Software Development, ERP & AI',
      'home.cards.software.desc': 'We support businesses with general software development, ERP implementation, and AI agent or application delivery for practical operational improvement, stronger process control, and better day-to-day execution.',
      'home.cards.software.b1': 'Custom software delivery',
      'home.cards.software.b2': 'ERP implementation support',
      'home.cards.software.b3': 'AI agents and AI applications',
      'home.cards.software.b4': 'Workflow and integration planning',

      'home.cards.ecom.title': 'Global E-Commerce Solutions',
      'home.cards.ecom.desc': 'We help businesses launch, scale, and optimize international online operations with end-to-end execution across Shopify, Amazon, marketing, compliance, and supply chain planning, with practical support from setup through ongoing growth.',
      'home.cards.ecom.b1': 'Shopify and Amazon launch support',
      'home.cards.ecom.b2': 'Product, SKU, and listing strategy',
      'home.cards.ecom.b3': 'Digital marketing and growth support',
      'home.cards.ecom.b4': 'Compliance and fulfillment planning',

      'home.approach.kicker': 'Our Approach',
      'home.approach.title': 'A Practical Delivery Model Across Advisory and Implementation Services',
      'home.approach.step1.title': 'Discovery',
      'home.approach.step1.desc': 'We conduct a thorough review of your business priorities, operational needs, and growth plans to identify the most relevant advisory and implementation paths.',
      'home.approach.step2.title': 'Strategy',
      'home.approach.step2.desc': 'We define the right service path, project scope, delivery sequence, and operating model based on your priorities and constraints.',
      'home.approach.step3.title': 'Execution',
      'home.approach.step3.desc': 'We move the work forward through application support, software delivery, ERP implementation, AI enablement, or channel launch execution.',
      'home.approach.step4.title': 'Optimization',
      'home.approach.step4.desc': 'We help refine systems, processes, reporting, and next-step priorities so the work continues to generate value after delivery.',

      'home.industries.kicker': 'Industries',
      'home.industries.title': 'Sector Expertise',
      'home.industries.subtitle': 'Our team has deep experience across technology, manufacturing, life sciences, and other innovation-driven sectors.',
      'home.industries.card.software.title': 'Software & Technology',
      'home.industries.card.software.desc': 'Custom development, SaaS platforms, AI/ML applications',
      'home.industries.card.manufacturing.title': 'Advanced Manufacturing',
      'home.industries.card.manufacturing.desc': 'Process innovation, automation, materials development',
      'home.industries.card.lifesciences.title': 'Life Sciences',
      'home.industries.card.lifesciences.desc': 'Medical devices, pharmaceuticals, biotech research',
      'home.industries.card.cleantech.title': 'Clean Technology',
      'home.industries.card.cleantech.desc': 'Renewable energy, sustainability, environmental tech',
      'home.industries.card.food.title': 'Food & Agriculture',
      'home.industries.card.food.desc': 'Food processing, AgTech, nutritional science',
      'home.industries.card.aerospace.title': 'Aerospace & Defense',
      'home.industries.card.aerospace.desc': 'Aviation systems, defense technologies, space tech',
      'home.industries.card.financial.title': 'Financial Services',
      'home.industries.card.financial.desc': 'FinTech, blockchain, payment systems',
      'home.industries.card.construction.title': 'Construction & Engineering',
      'home.industries.card.construction.desc': 'Building technologies, civil engineering, materials',
      'home.industries.cta': 'View All Industries',

      'home.clients.kicker': 'Our Clients',
      'home.clients.title': 'Trusted by Leading Organizations',

      'home.why.kicker': 'Why Henderson',
      'home.why.b1.title': 'Multidisciplinary Expertise',
      'home.why.b1.desc': 'Our team includes CPAs, P.Engs, and technical specialists who collaborate to address both the financial and technical aspects of your claim.',
      'home.why.b2.title': 'Audit-Ready Documentation',
      'home.why.b2.desc': 'Every claim we prepare is built to withstand CRA scrutiny. We provide complete audit defense support at no additional cost.',
      'home.why.b3.title': 'Aligned Interests',
      'home.why.b3.desc': "Our fee structure ensures we only succeed when you do. We're invested in maximizing your recovery while maintaining compliance.",
      'home.why.b4.title': 'Comprehensive Program Coverage',
      'home.why.b4.desc': "We assess eligibility across 50+ federal and provincial programs to ensure you're accessing every available funding opportunity.",

      'home.creds.title': 'Professional Credentials',
      'home.creds.cpa.title': 'Chartered Professional Accountants',
      'home.creds.cpa.desc': 'Licensed financial advisors',
      'home.creds.peng.title': 'Professional Engineers',
      'home.creds.peng.desc': 'Technical evaluation specialists',
      'home.creds.sred.title': 'SR&ED Certified Practitioners',
      'home.creds.sred.desc': 'Specialized training and certification',
      'home.creds.memberof': 'Member of',

      'home.cta.kicker': 'Ready to Get Started?',
      'home.cta.title': "Let's Discuss Your Business Priorities",
      'home.cta.desc': 'Our complimentary initial consultation provides a practical overview of the service paths that fit your business. We can assess funding priorities, technology initiatives, operating needs, and expansion goals in one discussion.',
      'home.cta.b1': 'Confidential, no-obligation discussion',
      'home.cta.b2': 'Preliminary eligibility assessment',
      'home.cta.b3': 'Clear explanation of next steps',
      'home.cta.button': 'Schedule Your Consultation',

      'home.contact.kicker': 'Complimentary initial consultation',
      'home.contact.title': "Let's Talk About Your Next Initiative",
      'home.contact.subtitle': "Whether you're planning a funding strategy, software initiative, ERP rollout, AI application, or e-commerce expansion, our team is happy to start the conversation.",
      'home.contact.email_title': 'Schedule a Meeting by Email',
      'home.contact.email_desc': "Send us a brief note about your organization and current priorities, and we'll follow up to arrange a meeting at a time that works for you.",
      'home.contact.trust1': '100% Confidential',
      'home.contact.trust2': 'Senior-level advisors',
      'home.contact.trust3': 'No obligation',

      'home.footer.programs': 'SR&ED \u2022 IRAP \u2022 CanExport \u2022 FedDev Ontario',

      'footer.blurb': 'Henderson Consulting & Associates supports Canadian businesses with funding advisory, technology delivery, ERP implementation, AI applications, and global e-commerce execution.',
      'footer.blurb2': 'Serving clients across Canada and international growth markets.',

      'footer.copyright': '\u00a9 2025 Henderson Consulting & Associates. All rights reserved.',

      // Common
      'common.learn_more': 'Learn More',

      'about.hero.kicker': "About Us",
      'about.hero.title': "Dedicated to Helping Canadian Businesses Thrive",
      'about.hero.desc': "For over a decade, Henderson Consulting & Associates has supported businesses with practical advisory and implementation services across funding, technology, and growth initiatives.",
      'about.story.kicker': "Our Story",
      'about.story.title': "Built on Expertise, Driven by Results",
      'about.story.p1': "Henderson Consulting & Associates was founded in 2014 with a clear mission: to help businesses move important initiatives forward with sound advice, disciplined execution, and measurable results.",
      'about.story.p2': "Our early work centered on SR&ED and government funding, where clients needed specialized financial and technical support to navigate complex programs with confidence.",
      'about.story.p3': "Today, we operate as a broader advisory and implementation firm, helping clients not only with funding strategy, but also with software delivery, ERP implementation, AI applications, and global e-commerce expansion. Our multidisciplinary team continues to bring rigorous financial, operational, and technical expertise to every engagement.",
      'about.story.p4': "We take pride in building long-term relationships with our clients, supporting them through changing priorities as they scale, modernize, and enter new markets.",
      'about.foundation.kicker': "Our Foundation",
      'about.values.title': "Mission & Values",
      'about.mission.title': "Our Mission",
      'about.mission.desc': "To help businesses move strategic initiatives forward through clear advice, disciplined execution, and a practical focus on outcomes.",
      'about.vision.title': "Our Vision",
      'about.vision.desc': "To be recognized as a trusted advisory and implementation partner for businesses navigating funding, technology, operations, and expansion.",
      'about.values.integrity.title': "Integrity",
      'about.values.integrity.desc': "We maintain the highest ethical standards in every engagement.",
      'about.values.excellence.title': "Excellence",
      'about.values.excellence.desc': "We pursue the highest quality in our work and deliverables.",
      'about.values.partnership.title': "Partnership",
      'about.values.partnership.desc': "We build lasting relationships based on trust and mutual success.",
      'about.values.innovation.title': "Innovation",
      'about.values.innovation.desc': "We continuously improve our methods and stay current with program changes.",
      'about.team.kicker': "Our Team",
      'about.team.title': "Leadership",
      'about.team.desc': "Our leadership team brings together experience across finance, compliance, business operations, and complex client delivery.",
      'about.team.gabriel.title': "Managing Director and Partner",
      'about.team.gabriel.desc': "Senior Chartered Professional Accountant with extensive experience in taxation, compliance, and strategic advisory work supporting complex client engagements.",
      'about.team.gordon.title': "Partner",
      'about.team.gordon.desc': "Former senior financial executive at a multinational, specializing in complex financial structures and reporting strategies to support government subsidy applications.",
      'about.expertise.kicker': "Our Expertise",
      'about.expertise.title': "A Multidisciplinary Approach",
      'about.expertise.desc': "Complex client engagements require expertise that spans financial, technical, operational, and regulatory domains. Our team brings together professionals from diverse backgrounds to deliver practical, integrated support.",
      'about.expertise.financial.title': "Financial Expertise",
      'about.expertise.financial.desc': "CPAs and financial analysts who ensure accurate expenditure calculations and tax credit optimization.",
      'about.expertise.technical.title': "Technical Expertise",
      'about.expertise.technical.desc': "Engineers and scientists who evaluate project eligibility and document technological advancements.",
      'about.expertise.regulatory.title': "Regulatory Expertise",
      'about.expertise.regulatory.desc': "Specialists with direct CRA experience who understand audit procedures and compliance requirements.",
      'about.expertise.writing.title': "Technical Writing",
      'about.expertise.writing.desc': "Skilled writers who translate complex R&D activities into clear, compelling claim narratives.",
      'about.stats.value_label': "Client Value Delivered",
      'about.stats.approval_label': "Approval Rate",
      'about.stats.clients_label': "Clients Served",
      'about.stats.years_label': "Years Experience",
      'about.affiliations.kicker': "Professional Affiliations",
      'about.affiliations.title': "Recognized Credentials & Memberships",
      'about.cta.title': "Ready to Work Together?",
      'about.cta.desc': "We'd welcome the opportunity to learn about your business and discuss how we can support your next funding, technology, operations, or expansion initiative. Schedule a consultation with our team today.",
    
      'software.deliver.p4': "Common build work includes modern business websites (fast, SEO-friendly, and easy to maintain), CRM systems to manage leads and client pipelines, and practical AI workflows that connect documents, internal knowledge, and day-to-day operations.",
      'software.core.website': "Business website design and build (marketing sites, landing pages, and scalable content updates)",
      'software.core.crm': "CRM and internal system development (lead tracking, pipeline visibility, and client onboarding workflows)",
      'software.core.aiworkflows': "AI workflows and agent enablement (document intake, knowledge retrieval, reporting, and routine task automation)",
},
    zh: {
      'nav.home': '\u9996\u9875',
      'nav.about': '\u5173\u4e8e\u6211\u4eec',
      'nav.services': '\u670d\u52a1',
      'nav.funding': '\u653f\u5e9c\u8865\u8d34\u9879\u76ee',
      'nav.industries': '\u884c\u4e1a\u9886\u57df',
      'nav.blogs': '\u535a\u5ba2',
      'cta.schedule': '\u9884\u7ea6\u54a8\u8be2',

      'footer.services': '\u670d\u52a1',
      'footer.company': '\u516c\u53f8',
      'footer.services_overview': '\u670d\u52a1\u603b\u89c8',
      'footer.sred': 'SR&ED \u54a8\u8be2',
      'footer.software': '\u8f6f\u4ef6\u5f00\u53d1\u3001ERP \u4e0e AI',
      'footer.ecommerce': '\u5168\u7403\u7535\u5546',
      'footer.funding': '\u653f\u5e9c\u8865\u8d34\u9879\u76ee',
      'footer.industries': '\u884c\u4e1a\u9886\u57df',
      'footer.about': '\u5173\u4e8e\u6211\u4eec',
      'footer.blogs': '\u535a\u5ba2',
      'footer.contact': '\u8054\u7cfb\u6211\u4eec',
      'footer.privacy': '\u9690\u79c1\u653f\u7b56',
      'footer.terms': '\u670d\u52a1\u6761\u6b3e',
      'footer.tagline': '\u653f\u5e9c\u8865\u8d34\u54a8\u8be2 \u2022 \u8f6f\u4ef6 \u2022 ERP \u2022 AI \u2022 \u7535\u5546',

      'funding.resources.search_placeholder': '\u641c\u7d22\u653f\u5e9c\u8865\u8d34\u8d44\u6e90\u2026',

      'funding.hero.kicker': '\u653f\u5e9c\u8865\u8d34\u9879\u76ee',
      'funding.hero.title': '\u653f\u5e9c\u62e8\u6b3e\u4e0e\u8865\u8d34\u9879\u76ee',
      'funding.hero.subtitle': '\u9664\u4e86 SR&ED \u4e4b\u5916\uff0c\u52a0\u62ff\u5927\u8fd8\u6709\u8bb8\u591a\u8054\u90a6\u53ca\u7701\u7ea7\u9879\u76ee\u63d0\u4f9b\u62e8\u6b3e\u3001\u8d44\u52a9\u4e0e\u8865\u8d34\u3002\u6211\u4eec\u5e2e\u4f60\u8bc6\u522b\u5e76\u83b7\u5f97\u4f60\u7b26\u5408\u6761\u4ef6\u7684\u6240\u6709\u9879\u76ee\u3002',

      'funding.overview.kicker': '\u6211\u4eec\u7684\u65b9\u6cd5',
      'funding.overview.title': '\u5168\u9762\u7684\u653f\u5e9c\u8865\u8d34\u7b56\u7565',
      'funding.overview.p1': '\u52a0\u62ff\u5927\u653f\u5e9c\u5728\u8054\u90a6\u3001\u7701\u7ea7\u4e0e\u533a\u57df\u673a\u6784\u4e4b\u95f4\u63d0\u4f9b\u8d85\u8fc7 1,500 \u4e2a\u653f\u5e9c\u8865\u8d34\u9879\u76ee\u3002\u8981\u5728\u8fd9\u4e2a\u7cfb\u7edf\u4e2d\u9ad8\u6548\u5bfc\u822a\uff0c\u9700\u8981\u5bf9\u9879\u76ee\u8981\u6c42\u3001\u7533\u8bf7\u6d41\u7a0b\u4e0e\u8bc4\u5ba1\u6807\u51c6\u6709\u6df1\u5165\u4e86\u89e3\u3002',
      'funding.overview.p2': '\u5728 Henderson Consulting\uff0c\u6211\u4eec\u91c7\u7528\u5168\u9762\u7684\u8865\u8d34\u7b56\u7565\u3002\u6211\u4eec\u4e0d\u53ea\u805a\u7126\u67d0\u4e00\u4e2a\u9879\u76ee\uff0c\u800c\u662f\u4f1a\u5c06\u4f60\u7684\u4e1a\u52a1\u6d3b\u52a8\u4e0e\u6211\u4eec\u7684 50+ \u4e2a\u9879\u76ee\u6570\u636e\u5e93\u8fdb\u884c\u5339\u914d\uff0c\u4ece\u800c\u627e\u51fa\u4f60\u53ef\u80fd\u7b26\u5408\u6761\u4ef6\u7684\u5168\u90e8\u673a\u4f1a\u3002',
      'funding.overview.p3': '\u6211\u4eec\u7684\u56e2\u961f\u4f1a\u51c6\u5907\u6709\u8bf4\u670d\u529b\u7684\u7533\u8bf7\u6587\u6863\uff0c\u6e05\u6670\u5730\u9a71\u52a8\u3001\u8868\u8fbe\u4f60\u7684\u9879\u76ee\u4e0e\u9879\u76ee\u76ee\u6807\u7684\u5339\u914d\u5173\u7cfb\uff0c\u63d0\u9ad8\u901a\u8fc7\u7387\u5e76\u5c3d\u53ef\u80fd\u63d0\u9ad8\u83b7\u6279\u91d1\u989d\u3002',

      'funding.stats.programs_tracked': '\u8ddf\u8e2a\u9879\u76ee\u6570',
      'funding.stats.approval_rate': '\u901a\u8fc7\u7387',
      'funding.stats.funding_secured': '\u7d2f\u8ba1\u534f\u52a9\u83b7\u6279',
      'funding.stats.years_experience': '\u5e74\u884c\u4e1a\u7ecf\u9a8c',

      'funding.categories.kicker': '\u9879\u76ee\u7c7b\u522b',
      'funding.categories.title': '\u53ef\u83b7\u5f97\u7684\u8865\u8d34\u7c7b\u578b',
      'funding.categories.nonrepayable.title': '\u65e0\u9700\u507f\u8fd8\u7684\u62e8\u6b3e',
      'funding.categories.nonrepayable.desc': '\u65e0\u9700\u507f\u8fd8\u7684\u76f4\u63a5\u8d44\u52a9\u3002\u901a\u5e38\u9700\u8981\u5b8c\u6210\u9879\u76ee\u5e76\u63d0\u4ea4\u76f8\u5173\u62a5\u544a\uff0c\u4f46\u6761\u4ef6\u6700\u4e3a\u4f18\u60e0\u3002',
      'funding.categories.taxcredits.title': '\u7a0e\u6536\u51cf\u514d\u4e0e\u6fc0\u52b1',
      'funding.categories.taxcredits.desc': '\u8054\u90a6\u4e0e\u7701\u7ea7\u7a0e\u6536\u62b5\u514d\u53ef\u51cf\u8f7b\u7a0e\u8d1f\u6216\u63d0\u4f9b\u53ef\u9000\u8fd8\u5f0f\u62b5\u514d\uff0c\u5305\u62ec SR&ED \u4ee5\u53ca\u6570\u5b57\u5a92\u4f53\u7a0e\u6536\u62b5\u514d\u7b49\u3002',
      'funding.categories.repayable.title': '\u9700\u8981\u507f\u8fd8\u7684\u8d44\u52a9',
      'funding.categories.repayable.desc': '\u653f\u5e9c\u652f\u6301\u7684\u8d37\u6b3e\u6216\u8d44\u52a9\uff0c\u6761\u4ef6\u66f4\u4f18\u60e0\uff0c\u5305\u62ec\u4f4e\u606f\u6216\u65e0\u606f\u3001\u7075\u6d3b\u7684\u8fd8\u6b3e\u6761\u6b3e\u3002',

      'funding.featured.kicker': '\u91cd\u70b9\u9879\u76ee',
      'funding.featured.title': '\u6211\u4eec\u652f\u6301\u7684\u5173\u952e\u8865\u8d34\u9879\u76ee',

      'funding.program.label.funding_amount': '\u8d44\u52a9\u91d1\u989d',
      'funding.program.label.eligible_costs': '\u7b26\u5408\u6761\u4ef6\u7684\u8d39\u7528',
      'funding.program.label.best_for': '\u9002\u7528\u4e8e',
      'funding.program.label.credit_rate': '\u62b5\u514d\u6bd4\u4f8b',

      'funding.program.irap.desc': 'NRC-IRAP \u4e3a\u52a0\u62ff\u5927\u4e2d\u5c0f\u4f01\u4e1a\uff08SME\uff09\u63d0\u4f9b\u8d44\u91d1\u652f\u6301\u4e0e\u54a8\u8be2\u670d\u52a1\uff0c\u5e2e\u52a9\u63d0\u5347\u521b\u65b0\u80fd\u529b\u5e76\u63a8\u52a8\u6280\u672f\u5546\u4e1a\u5316\u3002\u8be5\u9879\u76ee\u53ef\u4e3a\u7814\u53d1\uff08R&D\uff09\u3001\u9752\u5e74\u5c31\u4e1a\u4ee5\u53ca\u6280\u672f\u4e0e\u5546\u4e1a\u4e13\u5bb6\u652f\u6301\u7b49\u65b9\u9762\u63d0\u4f9b\u8d44\u52a9\u3002',
      'funding.program.canexport.desc': 'CanExport \u4e3a\u51c6\u5907\u5f00\u62d3\u65b0\u51fa\u53e3\u5e02\u573a\u7684\u52a0\u62ff\u5927\u4e2d\u5c0f\u4f01\u4e1a\uff08SME\uff09\u63d0\u4f9b\u76f4\u63a5\u8d44\u91d1\u652f\u6301\u3002\u8be5\u9879\u76ee\u652f\u6301\u56fd\u9645\u5e02\u573a\u5f00\u53d1\u6d3b\u52a8\uff0c\u5305\u62ec\u5e02\u573a\u7814\u7a76\u3001\u53c2\u5c55\u4ee5\u53ca\u56fd\u9645\u5546\u52a1\u65c5\u884c\u7b49\u3002',
      'funding.program.feddev.desc': 'FedDev Ontario\uff08\u52a0\u62ff\u5927\u5b89\u5927\u7565\u5357\u90e8\u8054\u90a6\u7ecf\u6d4e\u53d1\u5c55\u673a\u6784\uff09\u901a\u8fc7\u591a\u9879\u8ba1\u5212\u652f\u6301\u7ecf\u6d4e\u589e\u957f\u4e0e\u4ea7\u4e1a\u591a\u5143\u5316\uff0c\u5305\u62ec Regional Innovation Ecosystem \u548c Business Scale-up and Productivity \u7b49\u9879\u76ee\u3002',
      'funding.program.oidmtc.desc': 'OIDMTC \u4e3a\u5728\u5b89\u5927\u7565\u7701\u5f00\u53d1\u4ea4\u4e92\u5f0f\u6570\u5b57\u5a92\u4f53\u4ea7\u54c1\u7684\u7b26\u5408\u6761\u4ef6\u4f01\u4e1a\u63d0\u4f9b\u53ef\u9000\u8fd8\u5f0f\u7a0e\u6536\u62b5\u514d\u3002\u8be5\u62b5\u514d\u9002\u7528\u4e8e\u7b26\u5408\u8981\u6c42\u7684\u4eba\u529b\u6210\u672c\u4ee5\u53ca\u5e02\u573a\u8425\u9500\u4e0e\u5206\u53d1\u8d39\u7528\u3002',

      'funding.additional.kicker': '\u66f4\u591a\u9879\u76ee',
      'funding.additional.title': '\u5176\u4ed6\u6211\u4eec\u652f\u6301\u7684\u9879\u76ee',
      'funding.additional.sif.desc': '\u5927\u578b R&D \u4e0e\u5546\u4e1a\u5316\u9879\u76ee',
      'funding.additional.cjg.desc': '\u57f9\u8bad\u4e0e\u6280\u80fd\u63d0\u5347\u8d44\u52a9',
      'funding.additional.sdtc.desc': '\u6e05\u6d01\u6280\u672f\u7814\u53d1\u4e0e\u793a\u8303',
      'funding.additional.film.desc': '\u5236\u4f5c\u670d\u52a1\u4e0e\u4eba\u5de5\u6210\u672c\u62b5\u514d',
      'funding.additional.wes.desc': '\u652f\u6301\u5973\u6027\u521b\u4e1a\u4f01\u4e1a',
      'funding.additional.bdc.desc': '\u878d\u8d44\u4e0e\u54a8\u8be2\u670d\u52a1',
      'funding.additional.edc.desc': '\u51fa\u53e3\u878d\u8d44\u4e0e\u4fdd\u9669',
      'funding.additional.provincial.desc': '\u7701\u7ea7\u7814\u53d1\u6fc0\u52b1\u9879\u76ee',
      'funding.additional.agri.desc': '\u519c\u4e1a\u4e0e\u98df\u54c1\u521b\u65b0',

      'funding.process.kicker': '\u64cd\u4f5c\u6d41\u7a0b',
      'funding.process.title': '\u6211\u4eec\u5982\u4f55\u5e2e\u4f60\u83b7\u5f97\u653f\u5e9c\u8865\u8d34',
      'funding.process.step1.title': '\u8865\u8d34\u8bc4\u4f30',
      'funding.process.step1.desc': '\u6211\u4eec\u4f1a\u6839\u636e\u4f60\u7684\u4e1a\u52a1\u6d3b\u52a8\u4e0e\u53d1\u5c55\u89c4\u5212\uff0c\u8bc6\u522b\u5404\u7c7b\u9002\u7528\u7684\u8865\u8d34\u9879\u76ee\u3002',
      'funding.process.step2.title': '\u7b56\u7565\u5236\u5b9a',
      'funding.process.step2.desc': '\u6211\u4eec\u4f1a\u57fa\u4e8e\u9879\u76ee\u5339\u914d\u5ea6\u3001\u65f6\u95f4\u5b89\u6392\u4e0e\u6210\u529f\u6982\u7387\uff0c\u5236\u5b9a\u4f18\u5148\u7ea7\u6e05\u6670\u7684\u7533\u8bf7\u7b56\u7565\u3002',
      'funding.process.step3.title': '\u7533\u8bf7\u51c6\u5907',
      'funding.process.step3.desc': '\u6211\u4eec\u4f1a\u51c6\u5907\u5b8c\u6574\u7684\u7533\u8bf7\u6750\u6599\uff0c\u63d0\u4f9b\u6709\u8bf4\u670d\u529b\u7684\u6545\u4e8b\u7ebf\u4ee5\u53ca\u51c6\u786e\u7684\u8d22\u52a1\u9884\u6d4b\u3002',
      'funding.process.step4.title': '\u5168\u7a0b\u652f\u6301',
      'funding.process.step4.desc': '\u6211\u4eec\u8d1f\u8d23\u63d0\u4ea4\u4e0e\u8ddf\u8fdb\u6d41\u7a0b\uff0c\u5e76\u5728\u8bc4\u5ba1\u3001\u6279\u51c6\u4e0e\u540e\u7eed\u5408\u89c4\u9636\u6bb5\u4e3a\u4f60\u63d0\u4f9b\u652f\u6301\u3002',

      'funding.resources.kicker': '\u8865\u8d34\u8d44\u6e90',
      'funding.resources.title': '\u6d4f\u89c8\u653f\u5e9c\u8865\u8d34\u76f8\u5173\u6587\u7ae0',
      'funding.resources.subtitle': '\u6d4f\u89c8\u6211\u4eec\u7cbe\u9009\u7684\u8865\u8d34\u6307\u5357\u3001\u8d44\u683c\u6761\u4ef6\u4e0e\u7533\u8bf7\u6280\u5de7\u3002',
      'funding.resources.no_results': '\u6ca1\u6709\u627e\u5230\u5339\u914d\u4f60\u641c\u7d22\u7684\u8d44\u6e90\u3002\u8bf7\u5c1d\u8bd5\u4e0d\u540c\u5173\u952e\u8bcd\u3002',
      'funding.resources.read_more': '\u9605\u8bfb\u66f4\u591a',

      'funding.cta.title': '\u53d1\u73b0\u4f60\u7684\u8865\u8d34\u673a\u4f1a',
      'funding.cta.subtitle': '\u8054\u7cfb\u6211\u4eec\uff0c\u83b7\u5f97\u514d\u8d39\u7684\u8865\u8d34\u8bc4\u4f30\u3002\u6211\u4eec\u4f1a\u8bc6\u522b\u4f60\u53ef\u80fd\u7b26\u5408\u6761\u4ef6\u7684\u6240\u6709\u9879\u76ee\uff0c\u5e76\u7ed9\u51fa\u6700\u5927\u5316\u83b7\u6279\u91d1\u989d\u7684\u7b56\u7565\u5efa\u8bae\u3002',

      'footer.copyright': '\u00a9 2025 Henderson Consulting & Associates\u3002\u4fdd\u7559\u6240\u6709\u6743\u5229\u3002',

      // Common
      'common.learn_more': '\u4e86\u89e3\u66f4\u591a',

      // Home page (index)
      'home.hero.kicker': '\u8865\u8d34\u3001\u6280\u672f\u4e0e\u589e\u957f\u54a8\u8be2',
      'home.hero.title': '\u9762\u5411\u653f\u5e9c\u8865\u8d34\u3001\u8f6f\u4ef6\u3001ERP\u3001AI \u4e0e\u5168\u7403\u7535\u5546\u7684\u6218\u7565\u4e0e\u843d\u5730\u652f\u6301',
      'home.hero.subtitle': '\u6211\u4eec\u5e2e\u52a9\u4f01\u4e1a\u83b7\u5f97\u8865\u8d34\uff0c\u4ea4\u4ed8\u8f6f\u4ef6\u4e0e\u7cfb\u7edf\u9879\u76ee\uff0c\u843d\u5730 ERP\uff0c\u6784\u5efa AI \u5e94\u7528\uff0c\u5e76\u901a\u8fc7\u5168\u7403\u7535\u5546\u6269\u5c55\u589e\u957f\uff0c\u5f3a\u8c03\u52a1\u5b9e\u53ef\u6267\u884c\u7684\u4ea4\u4ed8\u3002',
      'home.hero.services': '\u6211\u4eec\u7684\u670d\u52a1',

      'home.cred.funding_secured': '\u7d2f\u8ba1\u534f\u52a9\u83b7\u6279',
      'home.cred.approval_rate': '\u901a\u8fc7\u7387',
      'home.cred.years_experience': '\u5e74\u884c\u4e1a\u7ecf\u9a8c',
      'home.cred.clients_served': '\u670d\u52a1\u5ba2\u6237\u6570',

      'home.about.kicker': '\u5173\u4e8e\u6211\u4eec',
      'home.about.title': '\u4f60\u7684\u6210\u957f\u3001\u6280\u672f\u4e0e\u6269\u5c55\u5408\u4f5c\u4f19\u4f34',
      'home.about.p1': 'Henderson Consulting & Associates \u662f\u4e00\u5bb6\u54a8\u8be2\u4e0e\u5b9e\u65bd\u673a\u6784\uff0c\u4e3a\u4f01\u4e1a\u63d0\u4f9b\u653f\u5e9c\u8865\u8d34\u7b56\u7565\u3001\u8f6f\u4ef6\u4ea4\u4ed8\u3001ERP \u5b9e\u65bd\u3001AI \u5e94\u7528\u4ee5\u53ca\u5168\u7403\u7535\u5546\u589e\u957f\u7684\u652f\u6301\u3002',
      'home.about.p2': '\u6211\u4eec\u56e2\u961f\u878d\u5408\u8d22\u52a1\u3001\u8fd0\u8425\u4e0e\u6280\u672f\u89c6\u89d2\uff0c\u966a\u4f60\u63a8\u8fdb\u90a3\u4e9b\u65e2\u9700\u8981\u6218\u7565\u89c4\u5212\u4e5f\u9700\u8981\u52a1\u5b9e\u843d\u5730\u7684\u590d\u6742\u9879\u76ee\u3002',
      'home.about.p3': '\u6211\u4eec\u4ee5\u7ed3\u679c\u4e3a\u5bfc\u5411\uff0c\u6ce8\u91cd\u6b65\u9aa4\u53ef\u6267\u884c\u3002\u65e0\u8bba\u4f60\u7684\u4f18\u5148\u4e8b\u9879\u662f\u83b7\u53d6\u53ef\u7528\u7684\u6fc0\u52b1\u8865\u8d34\u3001\u4e0a\u7ebf\u65b0\u7cfb\u7edf\uff0c\u8fd8\u662f\u5f00\u62d3\u65b0\u5e02\u573a\uff0c\u6211\u4eec\u90fd\u4f1a\u91c7\u53d6\u8ddf\u4f60\u76ee\u6807\u76f8\u5339\u914d\u7684\u6267\u884c\u65b9\u5f0f\u3002',
      'home.about.cta': '\u4e86\u89e3\u6211\u4eec\u7684\u56e2\u961f',

      'home.services.kicker': '\u6211\u4eec\u7684\u670d\u52a1',
      'home.services.title': '\u66f4\u5b8c\u6574\u7684\u670d\u52a1\u4f53\u7cfb',
      'home.services.subtitle': '\u76ee\u524d\u6211\u4eec\u7684\u670d\u52a1\u7ed3\u6784\u8986\u76d6\u8865\u8d34\u83b7\u53d6\u3001\u6280\u672f\u5b9e\u65bd\u3001\u8fd0\u8425\u73b0\u4ee3\u5316\u4ee5\u53ca\u6570\u5b57\u5316\u7535\u5546\u6267\u884c\u3002',

      'home.cards.sred.title': 'SR&ED \u7a0e\u6536\u62b5\u514d\u54a8\u8be2',
      'home.cards.sred.desc': 'Scientific Research and Experimental Development \uff08SR&ED\uff09\u9879\u76ee\u4e3a\u7b26\u5408\u6761\u4ef6\u7684 R&D \u6d3b\u52a8\u63d0\u4f9b\u53ef\u89c2\u7684\u7a0e\u6536\u6fc0\u52b1\u3002\u6211\u4eec\u7684\u6280\u672f\u4e0e\u8d22\u52a1\u4e13\u5bb6\u534f\u540c\u5de5\u4f5c\uff0c\u8bc6\u522b\u7b26\u5408\u6761\u4ef6\u7684\u9879\u76ee\uff0c\u5b8c\u5584\u6280\u672f\u6587\u6863\uff0c\u5e76\u51c6\u5907\u5408\u89c4\u7684\u7533\u62a5\u6750\u6599\uff0c\u6700\u5927\u5316\u4f60\u7684\u6536\u76ca\u3002',
      'home.cards.sred.b1': '\u6280\u672f\u8d44\u683c\u8bc4\u4f30',
      'home.cards.sred.b2': '\u9879\u76ee\u6587\u6863\u4e0e\u7533\u62a5\u6750\u6599\u51c6\u5907',
      'home.cards.sred.b3': 'CRA \u5ba1\u6838\u652f\u6301\u4e0e\u6297\u8fa9',
      'home.cards.sred.b4': '\u7701\u7ea7\u7a0e\u6536\u62b5\u514d\u534f\u540c',

      'home.cards.funding.title': '\u653f\u5e9c\u8865\u8d34\u9879\u76ee',
      'home.cards.funding.desc': '\u9664\u4e86 SR&ED \u4e4b\u5916\uff0c\u52a0\u62ff\u5927\u8fd8\u6709\u4f17\u591a\u8054\u90a6\u4e0e\u7701\u7ea7\u9879\u76ee\u53ef\u4e3a\u4f01\u4e1a\u63d0\u4f9b\u62e8\u6b3e\u3001\u8d44\u52a9\u4e0e\u8865\u8d34\u3002\u6211\u4eec\u4f1a\u57fa\u4e8e\u4f60\u7684\u4e1a\u52a1\u6d3b\u52a8\u8bc6\u522b\u9002\u7528\u9879\u76ee\uff0c\u5e76\u51c6\u5907\u6709\u8bf4\u670d\u529b\u7684\u7533\u8bf7\u6750\u6599\uff0c\u4ee5\u6ee1\u8db3\u4e25\u683c\u7684\u8bc4\u5ba1\u6807\u51c6\u3002',
      'home.cards.funding.b1': 'IRAP \u4e0e NRC \u76f8\u5173\u9879\u76ee',
      'home.cards.funding.b2': 'CanExport \u4e0e\u8d38\u6613\u76f8\u5173\u8d44\u52a9',
      'home.cards.funding.b3': '\u6570\u5b57\u5a92\u4f53\u4e0e\u5f71\u89c6\u7c7b\u7a0e\u6536\u62b5\u514d',
      'home.cards.funding.b4': '\u7701\u7ea7\u521b\u65b0\u6fc0\u52b1\u9879\u76ee',

      'home.cards.software.title': '\u8f6f\u4ef6\u5f00\u53d1\u3001ERP \u4e0e AI',
      'home.cards.software.desc': '\u6211\u4eec\u4e3a\u4f01\u4e1a\u63d0\u4f9b\u901a\u7528\u8f6f\u4ef6\u5f00\u53d1\u3001ERP \u5b9e\u65bd\u652f\u6301\uff0c\u4ee5\u53ca AI agent \u6216 AI \u5e94\u7528\u4ea4\u4ed8\uff0c\u4ee5\u63d0\u5347\u65e5\u5e38\u8fd0\u8425\u6548\u7387\u3001\u6d41\u7a0b\u7ba1\u63a7\u80fd\u529b\u4e0e\u6267\u884c\u8d28\u91cf\u3002',
      'home.cards.software.b1': '\u5b9a\u5236\u8f6f\u4ef6\u4ea4\u4ed8',
      'home.cards.software.b2': 'ERP \u5b9e\u65bd\u652f\u6301',
      'home.cards.software.b3': 'AI agent \u4e0e AI \u5e94\u7528',
      'home.cards.software.b4': '\u6d41\u7a0b\u4e0e\u96c6\u6210\u89c4\u5212',

      'home.cards.ecom.title': '\u5168\u7403\u7535\u5546\u89e3\u51b3\u65b9\u6848',
      'home.cards.ecom.desc': '\u6211\u4eec\u5e2e\u52a9\u4f01\u4e1a\u4ece\u542f\u52a8\u5230\u6269\u5f20\uff0c\u7cfb\u7edf\u5316\u4f18\u5316\u56fd\u9645\u5728\u7ebf\u4e1a\u52a1\uff0c\u8986\u76d6 Shopify\u3001Amazon\u3001\u8425\u9500\u3001\u5408\u89c4\u4e0e\u4f9b\u5e94\u94fe\u7b49\u5404\u73af\u8282\u7684\u7aef\u5230\u7aef\u6267\u884c\uff0c\u5e76\u63d0\u4f9b\u4ece\u521d\u59cb\u642d\u5efa\u5230\u540e\u7eed\u589e\u957f\u7684\u52a1\u5b9e\u652f\u6301\u3002',
      'home.cards.ecom.b1': 'Shopify \u4e0e Amazon \u4e0a\u7ebf\u652f\u6301',
      'home.cards.ecom.b2': '\u4ea7\u54c1\u3001SKU \u4e0e\u5217\u8868\u7b56\u7565',
      'home.cards.ecom.b3': '\u6570\u5b57\u8425\u9500\u4e0e\u589e\u957f\u652f\u6301',
      'home.cards.ecom.b4': '\u5408\u89c4\u4e0e\u5c65\u7ea6\u65b9\u6848\u89c4\u5212',

      'home.approach.kicker': '\u6211\u4eec\u7684\u65b9\u6cd5',
      'home.approach.title': '\u628a\u54a8\u8be2\u4e0e\u5b9e\u65bd\u6253\u901a\u7684\u52a1\u5b9e\u4ea4\u4ed8\u6a21\u5f0f',
      'home.approach.step1.title': '\u9700\u6c42\u6d1e\u5bdf',
      'home.approach.step1.desc': '\u6211\u4eec\u4f1a\u6df1\u5165\u4e86\u89e3\u4f60\u7684\u4e1a\u52a1\u76ee\u6807\u3001\u8fd0\u8425\u9700\u6c42\u4e0e\u589e\u957f\u8ba1\u5212\uff0c\u4ece\u800c\u627e\u51fa\u6700\u9002\u5408\u7684\u54a8\u8be2\u4e0e\u4ea4\u4ed8\u8def\u5f84\u3002',
      'home.approach.step2.title': '\u7b56\u7565\u8bbe\u8ba1',
      'home.approach.step2.desc': '\u6211\u4eec\u4f1a\u57fa\u4e8e\u4f60\u7684\u4f18\u5148\u7ea7\u4e0e\u7ea6\u675f\uff0c\u8bbe\u8ba1\u5bf9\u5e94\u7684\u670d\u52a1\u8def\u5f84\u3001\u9879\u76ee\u8303\u56f4\u3001\u4ea4\u4ed8\u8282\u594f\u4e0e\u8fd0\u4f5c\u6a21\u5f0f\u3002',
      'home.approach.step3.title': '\u6267\u884c\u63a8\u8fdb',
      'home.approach.step3.desc': '\u6211\u4eec\u53ef\u4ee5\u901a\u8fc7\u7533\u8bf7\u652f\u6301\u3001\u8f6f\u4ef6\u4ea4\u4ed8\u3001ERP \u5b9e\u65bd\u3001AI \u843d\u5730\u6216\u7535\u5546\u6e20\u9053\u4e0a\u7ebf\u7b49\u65b9\u5f0f\uff0c\u5e2e\u4f60\u628a\u4e8b\u60c5\u771f\u6b63\u505a\u6210\u3002',
      'home.approach.step4.title': '\u6301\u7eed\u4f18\u5316',
      'home.approach.step4.desc': '\u6211\u4eec\u5e2e\u4f60\u4f18\u5316\u7cfb\u7edf\u3001\u6d41\u7a0b\u4e0e\u62a5\u8868\uff0c\u4ee5\u53ca\u660e\u786e\u4e0b\u4e00\u6b65\u7684\u91cd\u70b9\uff0c\u786e\u4fdd\u4ea4\u4ed8\u4e4b\u540e\u4f9d\u7136\u6301\u7eed\u4ea7\u751f\u4ef7\u503c\u3002',

      'home.industries.kicker': '\u884c\u4e1a\u9886\u57df',
      'home.industries.title': '\u884c\u4e1a\u7ecf\u9a8c\u4e0e\u6df1\u5ea6',
      'home.industries.subtitle': '\u6211\u4eec\u5728\u6280\u672f\u3001\u5236\u9020\u3001\u751f\u547d\u79d1\u5b66\u7b49\u521b\u65b0\u9a71\u52a8\u578b\u884c\u4e1a\u62e5\u6709\u6df1\u539a\u79ef\u7d2f\u3002',
      'home.industries.card.software.title': '\u8f6f\u4ef6\u4e0e\u79d1\u6280',
      'home.industries.card.software.desc': '\u5b9a\u5236\u5f00\u53d1\u3001SaaS \u5e73\u53f0\u3001AI/ML \u5e94\u7528',
      'home.industries.card.manufacturing.title': '\u9ad8\u7aef\u5236\u9020',
      'home.industries.card.manufacturing.desc': '\u5de5\u827a\u521b\u65b0\u3001\u81ea\u52a8\u5316\u3001\u6750\u6599\u7814\u53d1',
      'home.industries.card.lifesciences.title': '\u751f\u547d\u79d1\u5b66',
      'home.industries.card.lifesciences.desc': '\u533b\u7597\u5668\u68b0\u3001\u5236\u836f\u3001\u751f\u7269\u79d1\u6280\u7814\u7a76',
      'home.industries.card.cleantech.title': '\u6e05\u6d01\u6280\u672f',
      'home.industries.card.cleantech.desc': '\u53ef\u518d\u751f\u80fd\u6e90\u3001\u53ef\u6301\u7eed\u53d1\u5c55\u3001\u73af\u4fdd\u79d1\u6280',
      'home.industries.card.food.title': '\u98df\u54c1\u4e0e\u519c\u4e1a',
      'home.industries.card.food.desc': '\u98df\u54c1\u52a0\u5de5\u3001AgTech\u3001\u8425\u517b\u79d1\u5b66',
      'home.industries.card.aerospace.title': '\u822a\u7a7a\u822a\u5929\u4e0e\u56fd\u9632',
      'home.industries.card.aerospace.desc': '\u822a\u7a7a\u7cfb\u7edf\u3001\u56fd\u9632\u6280\u672f\u3001\u592a\u7a7a\u79d1\u6280',
      'home.industries.card.financial.title': '\u91d1\u878d\u670d\u52a1',
      'home.industries.card.financial.desc': 'FinTech\u3001\u533a\u5757\u94fe\u3001\u652f\u4ed8\u7cfb\u7edf',
      'home.industries.card.construction.title': '\u5efa\u7b51\u4e0e\u5de5\u7a0b',
      'home.industries.card.construction.desc': '\u5efa\u7b51\u79d1\u6280\u3001\u571f\u6728\u5de5\u7a0b\u3001\u6750\u6599\u6280\u672f',
      'home.industries.cta': '\u67e5\u770b\u6240\u6709\u884c\u4e1a',

      'home.clients.kicker': '\u6211\u4eec\u7684\u5ba2\u6237',
      'home.clients.title': '\u6df1\u53d7\u5404\u7c7b\u9886\u5148\u7ec4\u7ec7\u4fe1\u8d56',

      'home.why.kicker': '\u4e3a\u4ec0\u4e48\u9009\u62e9 Henderson',
      'home.why.b1.title': '\u591a\u5b66\u79d1\u8054\u5408\u80fd\u529b',
      'home.why.b1.desc': '\u6211\u4eec\u7684\u56e2\u961f\u5305\u62ec CPA\u3001P.Eng \u4ee5\u53ca\u5404\u7c7b\u6280\u672f\u4e13\u5bb6\uff0c\u534f\u540c\u5904\u7406\u7533\u62a5\u4e2d\u7684\u8d22\u52a1\u4e0e\u6280\u672f\u4e24\u5927\u5173\u952e\u8981\u7d20\u3002',
      'home.why.b2.title': '\u5ba1\u6838\u53ef\u5ba1\u8ba1\u7684\u6587\u6863',
      'home.why.b2.desc': '\u6211\u4eec\u51c6\u5907\u7684\u7533\u62a5\u6750\u6599\u53ef\u4ee5\u7ecf\u5f97\u8d77 CRA \u7684\u5ba1\u67e5\u3002\u5ba1\u8ba1\u6297\u8fa9\u652f\u6301\u4e5f\u5305\u542b\u5728\u670d\u52a1\u5185\uff0c\u4e0d\u53e6\u6536\u8d39\u3002',
      'home.why.b3.title': '\u76ee\u6807\u4e00\u81f4',
      'home.why.b3.desc': '\u6211\u4eec\u7684\u6536\u8d39\u7ed3\u6784\u786e\u4fdd\u6211\u4eec\u53ea\u6709\u5728\u4f60\u6210\u529f\u7684\u65f6\u5019\u624d\u6210\u529f\u3002\u6211\u4eec\u5728\u6ce8\u91cd\u5408\u89c4\u7684\u524d\u63d0\u4e0b\u5c3d\u53ef\u80fd\u4e3a\u4f60\u4f18\u5316\u56de\u6536\u91d1\u989d\u3002',
      'home.why.b4.title': '\u66f4\u5168\u7684\u9879\u76ee\u8986\u76d6',
      'home.why.b4.desc': '\u6211\u4eec\u4f1a\u5728 50+ \u4e2a\u8054\u90a6\u4e0e\u7701\u7ea7\u9879\u76ee\u4e2d\u8bc4\u4f30\u4f60\u7684\u8d44\u683c\uff0c\u786e\u4fdd\u4f60\u4e0d\u4f1a\u9519\u8fc7\u4efb\u4f55\u53ef\u7528\u7684\u8865\u8d34\u673a\u4f1a\u3002',

      'home.creds.title': '\u4e13\u4e1a\u8d44\u8d28',
      'home.creds.cpa.title': '\u6ce8\u518c\u4f1a\u8ba1\u5e08\uff08CPA\uff09',
      'home.creds.cpa.desc': '\u6301\u724c\u8d22\u52a1\u987e\u95ee',
      'home.creds.peng.title': '\u6ce8\u518c\u5de5\u7a0b\u5e08\uff08P.Eng\uff09',
      'home.creds.peng.desc': '\u6280\u672f\u8bc4\u4f30\u4e13\u5bb6',
      'home.creds.sred.title': 'SR&ED \u8ba4\u8bc1\u4ece\u4e1a\u8005',
      'home.creds.sred.desc': '\u4e13\u9879\u57f9\u8bad\u4e0e\u8ba4\u8bc1',
      'home.creds.memberof': '\u6211\u4eec\u662f\u4ee5\u4e0b\u7ec4\u7ec7\u6210\u5458',

      'home.cta.kicker': '\u51c6\u5907\u5f00\u59cb\u4e86\u5417\uff1f',
      'home.cta.title': '\u6211\u4eec\u804a\u804a\u4f60\u7684\u4e1a\u52a1\u4f18\u5148\u4e8b\u9879',
      'home.cta.desc': '\u6211\u4eec\u7684\u514d\u8d39\u521d\u6b21\u54a8\u8be2\u4f1a\u7ed9\u4f60\u4e00\u4e2a\u6e05\u6670\u7684\u4e3b\u7ebf\u89c6\u56fe\uff0c\u5e2e\u4f60\u5224\u65ad\u54ea\u6761\u670d\u52a1\u8def\u5f84\u66f4\u9002\u5408\u4f60\u7684\u4e1a\u52a1\u3002\u6211\u4eec\u53ef\u4ee5\u5728\u4e00\u6b21\u8ba8\u8bba\u4e2d\u517c\u987e\u8865\u8d34\u4f18\u5148\u7ea7\u3001\u6280\u672f\u9879\u76ee\u3001\u8fd0\u8425\u9700\u6c42\u4e0e\u6269\u5c55\u76ee\u6807\u3002',
      'home.cta.b1': '\u4fdd\u5bc6\uff0c\u65e0\u7ed1\u5b9a\u4e49\u52a1\u7684\u6c9f\u901a',
      'home.cta.b2': '\u521d\u6b65\u8d44\u683c\u9884\u8bc4\u4f30',
      'home.cta.b3': '\u4e0b\u4e00\u6b65\u6e05\u6670\u8bf4\u660e',
      'home.cta.button': '\u9884\u7ea6\u54a8\u8be2',

      'home.contact.kicker': '\u514d\u8d39\u521d\u6b21\u54a8\u8be2',
      'home.contact.title': '\u804a\u804a\u4f60\u7684\u4e0b\u4e00\u4e2a\u9879\u76ee',
      'home.contact.subtitle': '\u4e0d\u7ba1\u4f60\u662f\u5728\u89c4\u5212\u8865\u8d34\u7b56\u7565\u3001\u63a8\u8fdb\u8f6f\u4ef6\u9879\u76ee\u3001ERP \u4e0a\u7ebf\uff0c\u843d\u5730 AI \u5e94\u7528\uff0c\u8fd8\u662f\u7535\u5546\u4e1a\u52a1\u6269\u5c55\uff0c\u6211\u4eec\u90fd\u5f88\u4e50\u610f\u4ece\u4e00\u6b21\u5bf9\u8bdd\u5f00\u59cb\u3002',
      'home.contact.email_title': '\u901a\u8fc7\u90ae\u4ef6\u9884\u7ea6\u4f1a\u8bae',
      'home.contact.email_desc': '\u7ed9\u6211\u4eec\u4e00\u6bb5\u7b80\u77ed\u63cf\u8ff0\uff0c\u4ecb\u7ecd\u4f60\u7684\u7ec4\u7ec7\u4e0e\u5f53\u524d\u4f18\u5148\u4e8b\u9879\uff0c\u6211\u4eec\u5c06\u5c3d\u5feb\u8054\u7cfb\u4f60\uff0c\u5b89\u6392\u4e00\u4e2a\u65b9\u4fbf\u7684\u65f6\u95f4\u4f1a\u8bae\u3002',
      'home.contact.trust1': '100% \u4fdd\u5bc6',
      'home.contact.trust2': '\u8d44\u6df1\u987e\u95ee',
      'home.contact.trust3': '\u65e0\u7ed1\u5b9a\u4e49\u52a1',

      'home.footer.programs': 'SR&ED \u2022 IRAP \u2022 CanExport \u2022 FedDev Ontario',

      'footer.blurb': 'Henderson Consulting & Associates \u4e3a\u52a0\u62ff\u5927\u4f01\u4e1a\u63d0\u4f9b\u8865\u8d34\u54a8\u8be2\u3001\u6280\u672f\u4ea4\u4ed8\u3001ERP \u5b9e\u65bd\u3001AI \u5e94\u7528\u4ee5\u53ca\u5168\u7403\u7535\u5546\u6267\u884c\u652f\u6301\u3002',
      'footer.blurb2': '\u670d\u52a1\u52a0\u62ff\u5927\u5168\u56fd\u5ba2\u6237\uff0c\u4e5f\u652f\u6301\u56fd\u9645\u5e02\u573a\u6269\u5c55\u3002',

      'about.hero.kicker': "关于我们",
      'about.hero.title': "致力于帮助加拿大企业持续成长",
      'about.hero.desc': "十多年来，Henderson Consulting & Associates 以务实的咨询与落地执行，支持企业推进融资、技术与增长相关的重要项目。",
      'about.story.kicker': "我们的故事",
      'about.story.title': "以专业为基础，以结果为导向",
      'about.story.p1': "Henderson Consulting & Associates 成立于 2014 年，使命明确：用清晰可靠的建议、严谨的执行与可衡量的结果，帮助企业推进关键项目。",
      'about.story.p2': "早期我们主要聚焦 SR&ED 与政府补贴项目，客户需要专业的财务与技术支持，才能更有把握地应对复杂项目与申报要求。",
      'about.story.p3': "如今我们已发展为更全面的咨询与实施机构：不仅提供融资策略支持，也覆盖软件交付、ERP 实施、AI 应用与全球电商扩张。我们的跨学科团队在每一次合作中都带来严谨的财务、运营与技术能力。",
      'about.story.p4': "我们以与客户建立长期合作关系为荣，在企业规模化、现代化升级与开拓新市场的过程中，持续支持其应对不断变化的重点与挑战。",
      'about.foundation.kicker': "我们的根基",
      'about.values.title': "使命与价值观",
      'about.mission.title': "我们的使命",
      'about.mission.desc': "以清晰建议、严谨执行并聚焦可落地成果，帮助企业推进战略性项目。",
      'about.vision.title': "我们的愿景",
      'about.vision.desc': "成为企业在融资、技术、运营与扩张过程中值得信赖的咨询与实施合作伙伴。",
      'about.values.integrity.title': "诚信",
      'about.values.integrity.desc': "在每一次合作中坚持最高的职业道德标准。",
      'about.values.excellence.title': "卓越",
      'about.values.excellence.desc': "在工作与交付成果中追求最高质量。",
      'about.values.partnership.title': "合作",
      'about.values.partnership.desc': "以信任与共同成功为基础，建立长期合作关系。",
      'about.values.innovation.title': "创新",
      'about.values.innovation.desc': "持续改进方法，并及时跟进项目政策变化。",
      'about.team.kicker': "我们的团队",
      'about.team.title': "领导团队",
      'about.team.desc': "我们的领导团队汇聚了财务、合规、企业运营与复杂项目交付方面的丰富经验。",
      'about.team.gabriel.title': "董事总经理兼合伙人",
      'about.team.gabriel.desc': "资深特许专业会计师，在税务、合规与战略咨询方面经验丰富，长期支持复杂客户项目。",
      'about.team.gordon.title': "合伙人",
      'about.team.gordon.desc': "曾任跨国企业资深财务高管，擅长复杂财务结构与报告策略，以支持政府补贴项目申请。",
      'about.expertise.kicker': "我们的专业能力",
      'about.expertise.title': "跨学科方法",
      'about.expertise.desc': "复杂项目需要覆盖财务、技术、运营与监管等多个领域的专业能力。我们汇聚多元背景的专业人士，提供务实且一体化的支持。",
      'about.expertise.financial.title': "财务专业",
      'about.expertise.financial.desc': "由注册会计师与财务分析师负责，确保成本计算准确，并优化税务抵免/补贴结果。",
      'about.expertise.technical.title': "技术专业",
      'about.expertise.technical.desc': "由工程师与科学家评估项目资格并梳理技术创新点与证明材料。",
      'about.expertise.regulatory.title': "法规与合规专业",
      'about.expertise.regulatory.desc': "具备直接 CRA 相关经验的专家，熟悉审核流程与合规要求。",
      'about.expertise.writing.title': "技术写作",
      'about.expertise.writing.desc': "经验丰富的写作者将复杂研发活动整理为清晰、有说服力的申报叙述。",
      'about.stats.value_label': "已交付的客户价值",
      'about.stats.approval_label': "通过率",
      'about.stats.clients_label': "服务客户",
      'about.stats.years_label': "从业经验",
      'about.affiliations.kicker': "专业组织与资质",
      'about.affiliations.title': "权威资质与会员资格",
      'about.cta.title': "准备开始合作了吗？",
      'about.cta.desc': "我们期待了解您的业务，并讨论如何支持您下一步在融资、技术、运营或扩张方面的关键项目。欢迎立即与我们团队预约咨询。",

      'software.deliver.p4': "常见交付包括：现代化业务官网（加载快、SEO 友好、便于维护）、用于管理线索与客户管道的 CRM 系统，以及将文档、内部知识与日常运营连接起来的务实 AI 工作流。",
      'software.core.website': "业务官网搭建（品牌官网、落地页，以及可扩展的内容更新机制）",
      'software.core.crm': "CRM 与内部系统开发（线索跟踪、销售/交付管道可视化、客户 onboarding 流程）",
      'software.core.aiworkflows': "AI 工作流与智能体落地（文档接入、知识检索、报告生成与日常任务自动化）",
    }
  };

  const placeholderTranslations = {
    'Search funding resources...': '\u641c\u7d22\u8d44\u52a9\u8d44\u6e90...'
  };

  function normalize(text) {
    return text.replace(/\s+/g, ' ').trim();
  }

  function translateByKey(lang) {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;

      if (!el.__originalI18nText) el.__originalI18nText = el.textContent;

      const dict = window.__HENDERSON_I18N__ && window.__HENDERSON_I18N__[lang];
      const translated = dict && Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;

      if (lang === 'zh' && translated != null) {
        el.textContent = translated;
      } else if (lang === 'en') {
        el.textContent = el.__originalI18nText;
      }
    });
  }

  function translateTextNodes(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(tag)) return NodeFilter.FILTER_REJECT;
        if (parent.closest && parent.closest('[data-i18n]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) nodes.push(current);

    nodes.forEach((node) => {
      if (!node.__originalText) node.__originalText = node.nodeValue;
      const normalized = normalize(node.__originalText);
      if (!normalized) return;
      if (lang === 'zh' && textTranslations[normalized]) {
        const leading = node.__originalText.match(/^\s*/)[0];
        const trailing = node.__originalText.match(/\s*$/)[0];
        node.nodeValue = `${leading}${textTranslations[normalized]}${trailing}`;
      } else if (lang === 'en') {
        node.nodeValue = node.__originalText;
      }
    });
  }

  function translateAttributes(lang) {
    // 1) Key-driven placeholder translation
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const dict = window.__HENDERSON_I18N__ && window.__HENDERSON_I18N__[lang];
      if (!dict) return;
      const t = dict[key];
      if (!t) return;

      if (!el.__originalI18nPlaceholder) {
        el.__originalI18nPlaceholder = el.getAttribute('placeholder') || '';
      }

      if (lang === 'en') {
        el.setAttribute('placeholder', el.__originalI18nPlaceholder);
      } else {
        el.setAttribute('placeholder', t);
      }
    });

    // 2) Legacy fallback for placeholder (exact-match based)
    document.querySelectorAll('[placeholder]:not([data-i18n-placeholder])').forEach((el) => {
      if (!el.__originalPlaceholder) el.__originalPlaceholder = el.getAttribute('placeholder');
      const normalized = normalize(el.__originalPlaceholder);
      if (lang === 'zh' && placeholderTranslations[normalized]) {
        el.setAttribute('placeholder', placeholderTranslations[normalized]);
      } else if (lang === 'en') {
        el.setAttribute('placeholder', el.__originalPlaceholder);
      }
    });
  }

  function translateHead(lang) {
    if (!document.__originalTitle) document.__originalTitle = document.title;
    document.title = lang === 'zh' && titleTranslations[document.__originalTitle]
      ? titleTranslations[document.__originalTitle]
      : document.__originalTitle;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      if (!meta.__originalContent) meta.__originalContent = meta.getAttribute('content');
      meta.setAttribute(
        'content',
        lang === 'zh' && metaTranslations[meta.__originalContent]
          ? metaTranslations[meta.__originalContent]
          : meta.__originalContent
      );
    }
  }

  function setActive(button, active) {
    button.classList.toggle('bg-navy-900', active);
    button.classList.toggle('text-white', active);
    button.classList.toggle('bg-white', !active);
    button.classList.toggle('text-navy-700', !active);
  }

  function applyLanguage(lang) {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    translateHead(lang);
    translateByKey(lang);
    translateTextNodes(lang);
    translateAttributes(lang);
    const enBtn = document.getElementById('lang-toggle-en');
    const zhBtn = document.getElementById('lang-toggle-zh');
    if (enBtn && zhBtn) {
      setActive(enBtn, lang === 'en');
      setActive(zhBtn, lang === 'zh');
    }
  }

  function createToggle() {
    if (!config.enableLanguageToggle) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'flex items-center rounded-full border border-navy-200 bg-white overflow-hidden ml-3';
    wrapper.innerHTML = `
      <button id="lang-toggle-en" type="button" class="px-4 py-2 text-sm font-medium transition">EN</button>
      <button id="lang-toggle-zh" type="button" class="px-4 py-2 text-sm font-medium transition">\u4e2d</button>
    `;

    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn && mobileBtn.parentElement) {
      mobileBtn.parentElement.insertBefore(wrapper, mobileBtn);
    } else {
      const headerRow = document.querySelector('header .flex.justify-between.items-center.py-5');
      if (headerRow) headerRow.appendChild(wrapper);
    }

    document.getElementById('lang-toggle-en').addEventListener('click', function () {
      localStorage.setItem(STORAGE_KEY, 'en');
      applyLanguage('en');
    });

    document.getElementById('lang-toggle-zh').addEventListener('click', function () {
      localStorage.setItem(STORAGE_KEY, 'zh');
      applyLanguage('zh');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    createToggle();
    const defaultLanguage = config.enableLanguageToggle
      ? (localStorage.getItem(STORAGE_KEY) || config.defaultLanguage || 'en')
      : 'en';
    applyLanguage(defaultLanguage);
  });
})();
