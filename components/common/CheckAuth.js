import React, { useEffect, useContext, useState } from 'react';
import userContex from '../context/userContex';
function CheckAuth(props) {
    const i = useContext(userContex);
    const checkEnrollment = async () => {
        try {
            let user
            const cookieValue = localStorage.getItem('authorization');
            props.setLoading(true)
            if (cookieValue) {
                let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/users/getUser?populate=country,state,profession`
                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        authorization: cookieValue
                    },
                });
                user = await response.json();

                props.setLoggedFunc && props.setLoggedFunc(true)
                if (cookieValue) {
                    let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/users/getUser?populate=country,state,profession`
                    const response = await fetch(url, {
                        method: 'POST',
                        headers: {
                            authorization: cookieValue
                        },
                    });
                    user = await response.json();

                    props.setLoggedFunc && props.setLoggedFunc(true)

                } else {
                    user = { enrolled: false }
                    props.setLoggedFunc && props.setLoggedFunc(false)
                }

            }
                props.setLoading(false)
                return user
            } catch (err) {
                props.setLoading(false)
                props.setLoggedFunc && props.setLoggedFunc(false)

                let user = {}
                user.enrolled = false
                return user
            }
        }
    
    const checkAuthen = async () => {
        await i.checkAuth(checkEnrollment, props.handleData)
    }
    useEffect(() => {
        checkAuthen()
    }, [])



    return (
        <div></div>
    );
}
export default CheckAuth;
