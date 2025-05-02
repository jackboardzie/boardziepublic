export const data = {
    whyListData: {
        title: "Why Choose Boardzie.com for Your Listings?",
        benefits: [
            "Reach tens of thousands of potential advertisers every month.",
            "We never charge any commission fees, maximizing your profits.",
            "No long-term contracts - flexibility at its best.",
            "Your listing is fully optimized for better visibility on Google searches.",
            "Showcase your photos, attachments, and videos to captivate your audience.",
            "Provide a direct link to your own website for enhanced engagement.",
            "Easily track your listing views and leads to measure success."
        ],
        contactInfo: {
            line1: "Single listings start at just $49.95 per month - an affordable way to gain exposure.",
            line2: "Have multiple listings or any questions? We're here to help.",
            line3: "Give us a call at",
            contactNumber: {
                name: "925-398-8369",
                value: "9253988369"
            }
        },
        sale_type: 'rent'
    },
    plansData: [
        {
            id: "standard",
            name: "Standard Listing",
            priceMonthly: 49.95,
            billQuarterly: 149.85,
            features: [
                "Appear below Featured Listings in search results for visibility",
                "No dedicated email blasts",
                "Listing optimized for improved Google search rankings",
                "Enjoy broad local and national exposure",
                "Display up to 10 high-resolution images for maximum appeal",
                "Include attachments and videos to enhance your listing",
                "Provide a direct link to your website for easy access",
                "Track listing views and leads for better insights and results"
            ],
            buttonPath: `/properties-funnel?plan_id=standard&sale_type=rent`
        },
        {
            id: "showcase",
            name: "Showcase Listing: Maximum Exposure!",
            priceMonthly: 99.95,
            billQuarterly: 299.85,
            features: [
                "Featured prominently above standard listings in search results for maximum visibility",
                "Send a dedicated email blast to a targeted audience",
                "Listing optimized for improved Google search rankings",
                "Enjoy broad local and national exposure",
                "Display up to 10 high-resolution images for maximum appeal",
                "Include attachments and videos to enhance your listing",
                "Provide a direct link to your website for easy access",
                "Track listing views and leads for better insights and results"
            ],
            buttonPath: `/properties-funnel?plan_id=showcase&sale_type=rent`
        },
    ]
}