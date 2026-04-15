// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mainNav = document.querySelector('.main-nav');

if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.main-nav') && !e.target.closest('.mobile-menu-btn')) {
            mainNav.classList.remove('active');
        }
    });
}

// Navigation search functionality
const navSearchInput = document.querySelector('.nav-search-input');
const navSearchBtn = document.querySelector('.nav-search-btn');

if (navSearchInput && navSearchBtn) {
    navSearchBtn.addEventListener('click', () => {
        if (navSearchInput.value.trim()) {
            performSearch(navSearchInput.value);
        }
    });
    
    navSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && navSearchInput.value.trim()) {
            performSearch(navSearchInput.value);
        }
    });
}

// Search function
function performSearch(query) {
    const normalizedQuery = query.toLowerCase().trim();
    const searchResults = {
        'swagelok': [
            'PFA Flared Fittings - Direct replacement for Swagelok SS-400 series',
            'PTFE Bonded Diaphragms - Compatible with Swagelok solenoid valves',
            '70MPa AED Rated O-Rings - Alternative to Swagelok high-pressure seals'
        ],
        'parker': [
            'Flexible Insulated Busbars - Parker compatible busbar solutions',
            'ESD Conductive Suction Cups - Parker pneumatic component alternative',
            '30kN Industrial Pulleys - Parker lifting equipment replacement'
        ],
        'bürkert': [
            'PTFE Bonded Diaphragms - 100% compatible with Bürkert solenoid valves',
            'Precision Peristaltic Pump Tubing - Bürkert pump system consumables',
            'Sintered Metal Filters - Bürkert sensor protection alternatives'
        ]
    };
    
    let results = [];
    
    // Check for exact matches
    if (searchResults[normalizedQuery]) {
        results = searchResults[normalizedQuery];
    } else {
        // Check for partial matches
        for (const [brand, items] of Object.entries(searchResults)) {
            if (normalizedQuery.includes(brand) || brand.includes(normalizedQuery)) {
                results = [...results, ...items];
            }
        }
    }
    
    // Display results
    if (results.length > 0) {
        alert('Search results for "' + query + '":\n\n' + results.join('\n'));
    } else {
        alert('No direct matches found for "' + query + '". Try searching for: Swagelok, Parker, Bürkert');
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (mainNav && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
            }
        }
    });
});

// Card hover effects
document.querySelectorAll('.industry-card, .industry-icon-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.3s ease';
    });
});

// Technical Inquiry Form Handling
const inquiryForm = document.getElementById('technical-inquiry-form');
if (inquiryForm) {
    inquiryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validate required fields
        const requiredFields = ['company-name', 'contact-name', 'email', 'industry', 'application'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            const input = document.getElementById(field);
            if (!input.value.trim()) {
                input.style.borderColor = '#dc3545';
                isValid = false;
            } else {
                input.style.borderColor = '#e0e0e0';
            }
        });
        
        if (!isValid) {
            alert('Please fill in all required fields marked with *');
            return;
        }
        
        // Prepare email content
        const emailSubject = 'Technical Inquiry - ' + data['company-name'];
        let emailBody = 'Technical Inquiry Details:\n\n';
        emailBody += 'Company: ' + data['company-name'] + '\n';
        emailBody += 'Contact: ' + data['contact-name'] + '\n';
        emailBody += 'Email: ' + data['email'] + '\n';
        emailBody += 'Phone: ' + (data['phone'] || 'Not provided') + '\n';
        emailBody += 'Industry: ' + data['industry'] + '\n\n';
        emailBody += 'Application Description:\n' + data['application'] + '\n\n';
        emailBody += 'Technical Specifications:\n' + (data['requirements'] || 'Not provided') + '\n\n';
        emailBody += 'Request Technical Sample: ' + (data['request-sample'] ? 'YES' : 'NO') + '\n';
        
        // Simulate form submission (in real implementation, this would be an AJAX call)
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            // In a real implementation, this would be an AJAX call to your backend
            console.log('Form submitted:', data);
            
            // Show success message
            alert('Thank you for your technical inquiry! Our engineering team will contact you within 24-48 hours.');
            
            // Reset form
            this.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Scroll to top of form
            this.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
        }, 1500);
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    console.log('BINGSEN GEAR website loaded successfully');
    
    // Add loading animation for cards
    const cards = document.querySelectorAll('.industry-icon-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});
// BINGSEN GEAR 智能询盘表单处理
function initSmartInquiryForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    // 自动识别 URL 并设置行业和来源
    const url = window.location.href.toLowerCase();
    const sourceInput = document.getElementById('source_page');
    const industrySelect = document.getElementById('industry_select');
    
    if (sourceInput && industrySelect) {
        if (url.includes('semiconductor')) {
            sourceInput.value = \"Semiconductor Page\";
            industrySelect.value = \"Semiconductor\";
        } else if (url.includes('hydrogen')) {
            sourceInput.value = \"Hydrogen Page\";
            industrySelect.value = \"Hydrogen\";
        } else if (url.includes('robotics')) {
            sourceInput.value = \"Robotics Page\";
            industrySelect.value = \"Robotics\";
        } else if (url.includes('safety')) {
            sourceInput.value = \"Safety Page\";
            industrySelect.value = \"Safety\";
        }
    }
    
    // 表单提交处理
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // 验证必填字段
        const requiredFields = ['name', 'company', 'email'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            const input = document.getElementById(field);
            if (!input.value.trim()) {
                input.style.borderColor = '#dc3545';
                isValid = false;
            } else {
                input.style.borderColor = '#e0e0e0';
            }
        });
        
        if (!isValid) {
            alert('Please fill in all required fields marked with *');
            return;
        }
        
        // 准备邮件内容
        const emailSubject = Technical Inquiry - \ (\);
        let emailBody = Technical Inquiry Details:\\n\\n;
        emailBody += Source Page: \\\n;
        emailBody += Full Name: \\\n;
        emailBody += Company: \\\n;
        emailBody += Email: \\\n;
        emailBody += Industry: \\\n;
        emailBody += Inquiry Type: \\\n\\n;
        emailBody += Message:\\n\\\n\\n;
        emailBody += ---\\nSubmitted via BINGSEN GEAR Smart Inquiry Form\\n;
        
        // 模拟表单提交
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            console.log('Smart inquiry form submitted:', data);
            
            // 显示成功消息
            alert('Thank you for your technical inquiry! Our engineering team will contact you within 24 business hours.');
            
            // 重置表单
            this.reset();
            
            // 重置按钮
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // 滚动到表单顶部
            this.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
        }, 1500);
    });
}

// Initialize smart inquiry form on page load
document.addEventListener('DOMContentLoaded', function() {
    initSmartInquiryForm();
});

// Smart RFQ Form Handling
function initSmartRFQForm() {
    const rfqForm = document.getElementById('smartRFQForm');
    if (!rfqForm) return;
    
    // Auto-detect source page
    const url = window.location.href.toLowerCase();
    const sourceInput = document.getElementById('rfq_source_page');
    const industrySelect = document.getElementById('rfq_industry');
    
    if (sourceInput && industrySelect) {
        if (url.includes('semiconductor')) {
            sourceInput.value = "Semiconductor Product Page";
            industrySelect.value = "Semiconductor";
        } else if (url.includes('hydrogen')) {
            sourceInput.value = "Hydrogen Product Page";
            industrySelect.value = "Hydrogen";
        } else if (url.includes('robotics')) {
            sourceInput.value = "Robotics Product Page";
            industrySelect.value = "Robotics";
        } else if (url.includes('safety')) {
            sourceInput.value = "Safety Product Page";
            industrySelect.value = "Safety";
        }
    }
    
    // Form submission handling
    rfqForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validate required fields
        const requiredFields = ['rfq_name', 'rfq_company', 'rfq_email', 'rfq_industry'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            const input = document.getElementById(field);
            if (!input.value.trim()) {
                input.style.borderColor = '#dc3545';
                isValid = false;
            } else {
                input.style.borderColor = '#e0e0e0';
            }
        });
        
        // Validate radio buttons
        const inquiryType = document.querySelector('input[name=\"type\"]:checked');
        if (!inquiryType) {
            alert('Please select an inquiry type');
            return;
        }
        
        if (!isValid) {
            alert('Please fill in all required fields marked with *');
            return;
        }
        
        // Prepare email content
        const emailSubject = Technical Inquiry - \ (\);
        let emailBody = SMART RFQ INQUIRY DETAILS:\\n\\n;
        emailBody += Source Page: \\\n;
        emailBody += Full Name: \\\n;
        emailBody += Company: \\\n;
        emailBody += Email: \\\n;
        emailBody += Industry: \\\n;
        emailBody += Part Number: \\\n;
        emailBody += Estimated Quantity: \\\n;
        emailBody += Inquiry Type: \\\n\\n;
        emailBody += Technical Requirements:\\n\\\n\\n;
        emailBody += ---\\nSubmitted via BINGSEN GEAR Smart RFQ Form\\n;
        
        // Simulate form submission
        const submitBtn = this.querySelector('.rfq-submit-btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            console.log('Smart RFQ form submitted:', data);
            
            // Show success message
            alert('Thank you for your technical inquiry! Our engineering team will contact you within 24 business hours.');
            
            // Reset form
            this.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Scroll to top of form
            this.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
        }, 1500);
    });
}

// Initialize all forms on page load
document.addEventListener('DOMContentLoaded', function() {
    initSmartInquiryForm();
    initSmartRFQForm();
});
