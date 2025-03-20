import React, { useEffect, useEffect } from 'react';

const MyNextJSPage = () => {

    useEffect(() => {
        var CT = {
            ABE: {
                Settings: {
                    language: 'en',
                    clientID: '868532',
                    proxyURL: '/otaproxy.php',
                    leadDays: 1,
                    durationDays: 5,
                    theme: {
                        primary: '#004AAD', // e.g #0000FF
                        secondary: '#004AAD', // e.g #FF0000
                        complimentary: '#004AAD', // e.g #000000
                    },
                    customStyles: [{
                        style_name: "css/step1.css",
                        style_path: "/"
                    }],
                    templateLayout: {
                        css: 'theme.css'
                    },
                    step1: {
                        deeplinkURL: '/search',
                    },
                    templateLayout: {
                        breadcrumbs: true
                    },
                    map: {
                        enable: false
                    },
                },
            }
        };

        CT.ABE.Settings.version = '4.0';
        var cts = document.createElement('script');
        cts.type = 'text/javascript';
        cts.async = true;
        cts.src = '//ajaxgeo.cartrawler.com/abe' + CT.ABE.Settings.version + '/ct_loader.js?' + new Date().getTime();
        var s = document.getElementsByTagName('script')[0];
        s.parentNode.insertBefore(cts, s);

        try {
            let regionNames = new Intl.DisplayNames([CT.ABE.Settings.language], {
                type: 'region'
            });
            // CT.ABE.Settings.requestResidenceID
            let country = regionNames.of('US');
            let ipCountry = document.getElementById("ipCountry");
        } catch (err) {
            
        }
        // document.querySelector("#ct_s1_search_button span").innerHTML = "Search";

    }, []);

    return (
        <>
                <div className="search-box">
                    <div className="search-box__container bg-color">
                        <div id="abe_ABE"></div>
                    </div>
                </div>
                <section className="search-box" style={{ display: 'none' }}>
                    {/* Rest of the HTML code */}
                </section>
                <section className="news-one">
                    {/* Rest of the HTML code */}
                </section>
                &nbsp;
        </>
    );
};

export default MyNextJSPage;
