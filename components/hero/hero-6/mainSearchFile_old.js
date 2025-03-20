import { useEffect } from "react";
import Head from "next/head";
import Script from "next/script";
import {Helmet} from "react-helmet";
const MainFilterSearchBox = () => {
    const loadScript = () => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/combine/npm/jquery@3/dist/jquery.min.js,npm/popper.js@1/dist/umd/popper.min.js,npm/bootstrap@4/js/dist/index.min.js,npm/bootstrap@4/js/dist/util.min.js,npm/bootstrap@4/js/dist/modal.min.js,npm/bootstrap@4/js/dist/dropdown.min.js,npm/bootstrap@4/js/dist/collapse.min.js,npm/ismobilejs@1';
        // script.async = true;
        document.body.appendChild(script);
        script.onload = () => {
            $(document).ready(()=>{
            const btXS = window.matchMedia('(max-width: 576px)').matches;
            const btSM = window.matchMedia('(max-width: 768px)').matches;
            const btMD = window.matchMedia('(max-width: 992px)').matches;
            const btLG = window.matchMedia('(max-width: 1200px)').matches;

            // custom payloads
            const payloads = {
                clientID: 559270,
                reducedS1Mobile: true,
            };

            // detect page type
            let pageType = '';
            const pageEl = document.getElementById('page_id');
            if (pageEl) {
                pageType = pageEl.value;
            }

            // detect pickup
            const pickupEl = document.getElementById('pickup_id');
            if (pickupEl) {
                payloads['pickupID'] = Number(pickupEl.value) || 0;
            }

            // mobile only
            
            if (isMobile.any && pageType === '/booking') {
                payloads['type'] = 'mobile';
                payloads['logo'] = `/logos/gocarhuk-light.svg`;
            }

            // Booking Engine Settings.
            var CT = {
                ABE: {
                    Settings: Object.assign(payloads, {
                        version: '5.0',
                        currency: "",
                        language: "en",
                        theme: {
                            primary: '#004AAD', // e.g #0000FF
                            secondary: '#004AAD', // e.g #FF0000
                            complimentary: '#004AAD', // e.g #000000
                        },
                        step1: {
                            legacy: false,
                            flexiWidth: true,
                            popoutIFrame: true,
                            responsive: true,
                            newDriverAge: true,
                            deeplinkURL: 'booking.html',
                            showAvailNewWindow: false,
                            orientation: 'landscape',
                            strings: {
                                headingText: 'Enter your pick-up location',
                            },
                        },
                        step2: {
                            filters: {
                                collapsed: {
                                    passenger: false,
                                    carGroup: false,
                                    'step2.share': true,
                                },
                            },
                        },
                        events: {
                            ready: function (event, status, data, api) {
                                //
                            },
                            searchcars: function (event, status, data, api) {
                                if (status === 'success') {
                                    dataLayer.push({
                                        event: 'searchcars',
                                    });
                                }
                            },
                            vehicles: function (event, status, data, api) {
                                if (status === 'success') {
                                    dataLayer.push({
                                        event: 'vehicles',

                                        pickupID: data.searchData.pickup.id,
                                        pickupLocation: data.searchData.pickup.location,
                                        pickupDate: data.searchData.pickup.date,
                                        pickupTime: data.searchData.pickup.hour,
                                        pickupCountry: data.searchData.pickup.country,

                                        returnID: data.searchData.dropoff.id,
                                        returnLocation: data.searchData.dropoff.location,
                                        returnDate: data.searchData.dropoff.date,
                                        returnTime: data.searchData.dropoff.hour,
                                        returnCountry: data.searchData.pickup.country,

                                        age: data.searchData.driverAge,
                                        currency: data.searchData.currency,
                                        residenceID: data.searchData.residence,
                                    });
                                }
                            },
                            vehicle: function (event, status, data, api) {
                                if (status === 'success') {
                                    dataLayer.push({
                                        event: 'vehicle',
                                        pickupLocation: data.searchData.pickup.location,
                                        pickupCountry: data.searchData.pickup.country,
                                        currency: data.searchData.currency,
                                        residence: data.searchData.residence,
                                        price: data.vehicleData.amount.price,
                                    });
                                }
                            },
                            details: function (event, status, data, api) {
                                if (status === 'success') {
                                    dataLayer.push({
                                        event: 'details',
                                    });
                                }
                            },
                            payment: function (event, status, data, api) {
                                if (status === 'success') {
                                    dataLayer.push({
                                        event: 'payment',
                                    });
                                }
                            },
                            confirmation: function (event, status, data, api) {
                                if (status === 'success') {
                                    dataLayer.push({
                                        event: 'confirmation',
                                        pickupLocation: data.searchData.pickup.location,
                                        pickupCountry: data.searchData.pickup.country,
                                        residence: data.searchData.residence,
                                        sipp: data.vehicleData.code,
                                        currency: data.searchData.currency,
                                        price: data.vehicleData.amount.price,
                                        insuranceBought: data.vehicleData.insurance.selected,
                                    });
                                }
                            },
                        },
                    }),
                },
            };

            // UTC date
            const dateTime = new Date();
            const utcDate = `${dateTime.getUTCFullYear()}${dateTime.getUTCMonth()}${dateTime.getUTCDay()}`;
            // inject script
            const injectCt = () => {
                const cts = document.createElement('script');
                // cts.async = true;
                cts.src = `https://ajaxgeo.cartrawler.com/abe${CT.ABE.Settings.version}/ct_loader.js?v=${utcDate}`;
                document.body.appendChild(cts);
            };

            // search button
            const searchBtn = document.getElementById('searchBtn');
            // inject
            if (searchBtn && btSM) {
                searchBtn.addEventListener('click', () => {
                    searchBtn.setAttribute('disabled', '');
                    searchBtn.innerHTML = `Please wait...`;
                    injectCt();
                });
            } else {
                injectCt();
            }

            if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                    navigator.serviceWorker.register('', { scope: '/' });
                });
            }
        })
        }
    }

    useEffect(() => {
        loadScript()
    }, [])
    return (
        <>
            <Head>
                <Helmet>
                <Script strategy="beforeInteractive" type="text/javascript"
                    src="https://cdn.jsdelivr.net/combine/npm/jquery@3/dist/jquery.min.js,npm/popper.js@1/dist/umd/popper.min.js,npm/bootstrap@4/js/dist/index.min.js,npm/bootstrap@4/js/dist/util.min.js,npm/bootstrap@4/js/dist/modal.min.js,npm/bootstrap@4/js/dist/dropdown.min.js,npm/bootstrap@4/js/dist/collapse.min.js,npm/ismobilejs@1"></Script>
                    </Helmet>
           
            </Head>
            <main className="main">
                <div className="search m-0">
                    <div className="container-fluid p-0">
                        {/* <link rel="stylesheet" href="./style.css"/> */}

                        <div ct-app="true">
                        </div>
                    </div>
                </div>
            </main>

        </>
    );
};

export default MainFilterSearchBox;
