const ALL_EVENTS = [
            // CONCERTS
            { id: 1,
                 title: "Coldplay: Music of the Spheres Tour", 
                category: "concert",
                 venue: "Jio World Garden",
                  time: "7:00 PM",
                   date: "Dec 15, 2025",
                    location: "Mumbai", 
                    image: "https://assets-in.bmscdn.com/nmcms/events/banner/desktop/media-desktop-coldplay-music-of-the-spheres-world-tour-0-2024-9-18-t-21-8-54.jpg",
                     price: 6500 },
            { id: 6,
                 title: "Arijit Singh: Live in Concert", 
                 category: "concert",
                  venue: "Stadium Arena",
                   time: "8:00 PM", 
                   date: "Feb 1, 2026", 
                   location: "Delhi", 
                   image: "https://static.wixstatic.com/media/e79a65_6aa0c8c96d9b44fe984bb697a5bda6a1~mv2.jpg/v1/fill/w_980,h_551,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/e79a65_6aa0c8c96d9b44fe984bb697a5bda6a1~mv2.jpg",
                    price: 3800 },
            { id: 11,
                 title: "Sonu Nigam: The Legend Tour", 
                 category: "concert", 
                 venue: "Open Air Stage", 
                 time: "6:00 PM",
                  date: "Mar 10, 2026", 
                  location: "Goa", 
                  image: "https://images.caxton.co.za/wp-content/uploads/sites/107/2025/03/Sonu-Nigam-Durban-SunCity-780x470.jpg",
                   price: 2900 },
            { id: 12, 
                title: "Karan Aujla: India Tour", 
                category: "concert", 
                venue: "Exhibition Center",
                 time: "7:30 PM", 
                 date: "Apr 5, 2026", 
                 location: "Chandigarh", 
                 image: "https://storage.googleapis.com/loudest-news-photo/news-photo/17555.Untitled-design.jpg",
                  price: 2100 },

            // SPORTS
            { id: 2,
                 title: "IND vs AUS: Test Match Day 1", 
                 category: "sports", 
                 venue: "Wankhede Stadium",
                  time: "9:30 AM",
                   date: "Dec 20, 2025", 
                   location: "Mumbai", 
                   image: "https://ss-i.thgim.com/public/incoming/lg2pxi/article68896712.ece/alternates/FREE_1200/WhatsApp%20Image%202024-11-21%20at%2022.45.43.jpeg",
                    price: 2200 },
            { id: 7, 
                title: "IPL:  RCB vs CSK - T20 Thriller", 
                category: "sports",
                 venue: "Chepauk Stadium",
                  time: "7:30 PM", 
                  date: "Apr 1, 2026",
                   location: "Chennai",
                    image: "https://i.pinimg.com/736x/87/ca/54/87ca54eb2c5ff453d8859354f6937426.jpg", 
                    price: 2800 },
            { id: 14,
                 title: "IPL: RCB vs MI", 
                 category: "sports", 
                 venue: "M. Chinnaswamy Stadium",
                  time: "7:30 PM", 
                  date: "Apr 10, 2026",
                   location: "Bangalore",
                    image: "https://pbs.twimg.com/media/FvqvHeWaEAETQJ3.jpg:large",
                     price: 2100 },
            { id: 15, 
                title: "Pro Kabaddi League Final- DD VS BW",
                 category: "sports",
                  venue: "Gachibowli Stadium", 
                  time: "8:00 PM", 
                  date: "Feb 15, 2026", 
                  location: "Hyderabad", 
                  image: "https://www.prokabaddi.com/static-assets/waf-images/1b/d2/cb/16-9/bMyQYun7uU.jpg", 
                  price: 1500 },
            { id: 16, 
                title: "ISL: FC Goa vs Mohun Bagan", 
                category: "sports", 
                venue: "Fatorda Stadium", 
                time: "7:30 PM",
                 date: "Jan 10, 2026",
                  location: "Goa", 
                  image: "https://ss-i.thgim.com/public/incoming/gi1ir3/article69009237.ece/alternates/FREE_1200/MBSG%20blog.jpg",
                  price: 900 },
            { id: 26,
                 title: "FIFA World Cup Qualifier: Barcelona vs Real Madrid", 
                 category: "sports", 
                 venue: "Salt Lake Stadium",
                  time: "6:00 PM", 
                  date: "Mar 25, 2026", 
                  location: "Kolkata", 
                  image: "https://i.ytimg.com/vi/Vw7v3eQMrTc/maxresdefault.jpg", 
                  price: 1800 },

            // COMEDY 
            { id: 3,
                 title: "Samay Raina: Stand Up Comedy", 
                 category: "comedy",
                  venue: "Convention Center",
                   time: "9:00 PM",
                    date: "Jan 10, 2026",
                     location: "Delhi", 
                     image: "https://assets-in.bmscdn.com/discovery-catalog/events/et00454335-wsaatxuunl-landscape.jpg", 
                     price: 900 },
            { id: 8, 
                title: "Zakir Khan: Haq Se Single",
                 category: "comedy", 
                 venue: "Club 47", 
                 time: "8:00 PM",
                  date: "Oct 28, 2025",
                   location: "Chennai", 
                   image: "https://images.moneycontrol.com/static-mcnews/2025/08/20250819102132_5-770x433.png", 
                   price: 1100 },
            { id: 17, 
                title: "Anubhav Singh Bassi: Bas Kar Bassi", 
                category: "comedy", 
                venue: "The Comedy Factory",
                 time: "9:30 PM",
                  date: "Feb 20, 2026", 
                  location: "Pune", 
                  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSft79d9PvfnGMEWr2P90qv94Ta8sZJHuBotg&s",
                   price: 1050 },
            { id: 18,
                 title: "Harsh Gujral: Jalebi Bhai",
                  category: "comedy",
                  venue: "Talkies Venue", 
                  time: "8:00 PM", 
                  date: "Aug 5, 2026",
                   location: "Lucknow", 
                   image: "https://storage.googleapis.com/goa-app-12a91.appspot.com/2024-07-12T05%3A54%3A49.026Zmedia-desktop-jo-bolta-hai-wohi-.webp?GoogleAccessId=firebase-adminsdk-zeqcj%40goa-app-12a91.iam.gserviceaccount.com&Expires=16447017600&Signature=HboALIbLydGWBzwqyMArlpSESqdRra%2FW7EpySmlGb%2BuwZUYxO7L%2B0O3QOpXiCu97veDXbh5bv2RFJTGQcd0ypmFZs%2FdW%2B4462JUSCG08GiXeSah7dV3XxeTr9%2BxJoHmtFl%2FYZ0qwV0t6V5H9vw2goiefNYU%2FMGVr%2FRBooT%2F2un2AaMfFCfg97ouyoBwdkBMuagWe5WXsRM2xh1qOf2lJzt238SFQw%2BJe1y4MQmY2SBZDhdpqUfGsxMdeBzUYL3si9uQEpewZx4%2BIRuPv3ryxXT8qA%2FhfiLUa8ZKUWNcdzuy1MAz5g8zlcHBOt1nc5QqEr402OUSEJkjew%2FD%2BTyy8nw%3D%3D", 
                   price: 850 },

            // MOVIES
            { id: 4,
                 title: "Animal",
                  category: "movies", 
                  venue: "PVR Cinemas",
                   time: "6:00 PM", 
                   date: "Oct 25, 2025",
                    location: "Bangalore",
                     image: "https://images.indianexpress.com/2024/01/Poster-of-Animal.jpeg", 
                     price: 350 },
            { id: 9, 
                title: "Raid 2",
                 category: "movies",
                  venue: "INOX", 
                  time: "3:00 PM",
                   date: "Dec 10, 2025",
                    location: "Kolkata", 
                    image: "https://mir-s3-cdn-cf.behance.net/projects/404/0bd564225141149.Y3JvcCw1NDAwLDQyMjMsMCw1MjE.jpg", 
                    price: 400 },
            { id: 20, 
                title: "Jawan", 
                category: "movies", 
                venue: "Cineplex", 
                time: "9:00 PM", 
                date: "Oct 30, 2025",
                 location: "Mumbai", 
                 image: "https://c.ndtvimg.com/2023-05/d0suqkhg_srk-_625x300_06_May_23.jpg", 
                 price: 380 },
            { id: 21, 
                title: "Bahubali",
                 category: "movies", 
                 venue: "Vintage Theatre", 
                 time: "1:00 PM", 
                 date: "Nov 15, 2025", 
                 location: "Delhi",
                  image: "https://c4.wallpaperflare.com/wallpaper/286/810/536/prabhas-bahubali-wallpaper-preview.jpg", 
                  price: 300 },
            { id: 22,
                 title: "Interstellar",
                  category: "movies",
                   venue: "Big Screens IMAX",
                    time: "11:00 PM", 
                    date: "Dec 31, 2025",
                     location: "Hyderabad",
                      image: "https://external-preview.redd.it/VnuONXAMolp-S45sBs2XnPeUbuW_-TrgyGzSsmovq2g.jpg?auto=webp&s=e7be46f8ff9ffb2ca148d3627f6b7772aadd3e3e", 
                      price: 450 },
            { id: 28,
                 title: "Deadpool 3", 
                 category: "movies",
                  venue: "Gala Cinema",
                   time: "8:00 PM", 
                   date: "Jan 25, 2026",
                   location: "Pune",
                    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/715b5211-681f-47a4-9d2a-31702395ee30/dg2bddm-2c1553f8-211b-4194-ba46-4434fe7027c1.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi83MTViNTIxMS02ODFmLTQ3YTQtOWQyYS0zMTcwMjM5NWVlMzAvZGcyYmRkbS0yYzE1NTNmOC0yMTFiLTQxOTQtYmE0Ni00NDM0ZmU3MDI3YzEuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.GZbXJgn2K8-cIciDecn9XtMTs3VPDCd9xZm_EXIUNAU",
                     price: 390 },
            { id: 29, 
                title: "Avengers Endgame",
                 category: "movies",
                  venue: "City Walk Mall",
                   time: "5:00 PM",
                    date: "Feb 14, 2026",
                     location: "Bangalore",
                      image: "https://i.redd.it/c6vvgssko2r21.jpg",
                       price: 420 },

            // KIDS SECTION
            { id: 5,
                 title: "Science Experiment Show Live",
                  category: "kids",
                   venue: "Exhibition Hall", 
                  time: "4:00 PM", 
                  date: "Nov 5, 2025",
                   location: "Pune", 
                   image: "https://www.shutterstock.com/image-vector/science-fair-vector-illustration-featuring-260nw-2582270135.jpg",
                    price: 500 },
            { id: 10, 
                title: "Indian Folk Puppet Show", 
                category: "kids", 
                venue: "Indoor Arena", 
                time: "5:00 PM", 
                date: "Jan 20, 2026",
                 location: "Mumbai",
                  image: "https://thumbs.dreamstime.com/b/faceless-cartoon-puppet-show-dancers-dussehra-festival-cultural-illustration-rajasthani-puppets-performing-traditional-405959629.jpg", 
                  price: 700 },
            { id: 23, 
                title: "Chhota Bheem Adventure Day", 
                category: "kids", 
                venue: "Community Center",
                 time: "3:00 PM",
                  date: "Mar 1, 2026",
                   location: "Bangalore",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ51IRbnRCl4sIACsVza7W3qSsIuXXdt3uVQg&s",
                     price: 450 },
        ];


        
        const eventsGrid = document.getElementById('eventsGrid');
        const myBookingsGrid = document.getElementById('myBookingsGrid');
        const categoryButtons = document.querySelectorAll('.category-button');
        const exploreButton = document.getElementById('exploreButton');
        const upcomingEventsSection = document.getElementById('upcomingEventsSection');
        const categoriesSection = document.getElementById('categoriesSection');
        const bookingsSection = document.getElementById('bookings');
        const myBookingsNav = document.getElementById('myBookingsNav');

        
        const authModal = document.getElementById('authModal');
        const authButton = document.getElementById('authButton');
        const logoutButton = document.getElementById('logoutButton');
        const closeButtons = document.querySelectorAll('.modal .close-button'); 
        const authForm = document.getElementById('authForm');
        const authTitle = document.getElementById('authTitle');
        const authSubmitButton = document.getElementById('authSubmitButton');
        const toggleLink = document.getElementById('toggleLink');
        const validationMessage = document.getElementById('validationMessage');
        const userNameDisplay = document.getElementById('userNameDisplay');
        
        
        const firstNameInput = document.getElementById('firstName');
        const lastNameInput = document.getElementById('lastName');
        const phoneNumberInput = document.getElementById('phoneNumber');
        const authEmailInput = document.getElementById('authEmail');
        const authPasswordInput = document.getElementById('authPassword');


        
        const detailModal = document.getElementById('detailModal');
        const detailTitle = document.getElementById('detailTitle');
        const detailVenue = document.getElementById('detailVenue');
        const detailDate = document.getElementById('detailDate');
        const detailTime = document.getElementById('detailTime');
        const detailCategory = document.getElementById('detailCategory');
        const detailPrice = document.getElementById('detailPrice');
        const isBookedMessage = document.getElementById('isBookedMessage');
        const detailBookButton = document.getElementById('detailBookButton');
        const ticketQuantityGroup = document.getElementById('ticketQuantityGroup');
        const ticketQuantityInput = document.getElementById('ticketQuantity');
        const bookedQuantityDisplay = document.getElementById('bookedQuantity');
        const totalPriceValue = document.getElementById('totalPriceValue');
        const totalPriceDisplay = document.getElementById('totalPriceDisplay');
        
       
        const detailRatingLine = document.getElementById('detailRatingLine');
        const detailRating = document.getElementById('detailRating');
        
        
        
        const successMessageOverlay = document.getElementById('successMessageOverlay');
        const successMessageBox = document.getElementById('successMessageBox');


        let isSigningUp = true;
        let bookedEvents = JSON.parse(localStorage.getItem('bookedEvents')) || {};
        let currentEventPrice = 0; 

        

        function openModal(modal) {
            modal.style.display = 'block';
        }

        function closeModal(modal) {
            modal.style.display = 'none';
        }

        
        function updateRequiredFields() {
            if (!isSigningUp) {
                
                // Hide fields for Log In
                firstNameInput.style.display = 'none';
                lastNameInput.style.display = 'none';
                phoneNumberInput.style.display = 'none';

                
                // Remove required attribute for Log In
                firstNameInput.required = false;
                lastNameInput.required = false;
                phoneNumberInput.required = false;
                authEmailInput.required = true;
                authPasswordInput.required = true;
                
            } else {
                // Show fields for Sign Up
                firstNameInput.style.display = 'block';
                lastNameInput.style.display = 'block';
                phoneNumberInput.style.display = 'block';

            
                // Add required attribute for Sign Up
                firstNameInput.required = true;
                lastNameInput.required = true;
                phoneNumberInput.required = true;
                authEmailInput.required = true;
                authPasswordInput.required = true;
            }
        }
        
        
        function showCustomSuccessMessage() {
            successMessageOverlay.style.display = 'flex'; 
            
            setTimeout(() => {
                successMessageOverlay.style.display = 'none';
            }, 3000); 
        }

        
        function updateAuthState() {
            const userName = localStorage.getItem('userName'); 
            if (userName) {
                authButton.style.display = 'none';
                logoutButton.style.display = 'block';
                userNameDisplay.style.display = 'block';
                userNameDisplay.textContent = `Hello, ${userName}!`;
            } else {
                authButton.style.display = 'block';
                logoutButton.style.display = 'none';
                userNameDisplay.style.display = 'none';
            }
            const activeButton = document.querySelector('.category-button.active');
            const activeCategory = activeButton ? activeButton.getAttribute('data-category') : 'all';
            filterEvents(activeCategory);
            renderBookings();
        }

    
        function createEventBox(event) {
            const eventId = event.id;
            const bookedQuantity = bookedEvents[eventId];
            const isBooked = !!bookedQuantity;

            const box = document.createElement('div');
            box.className = 'event-box';
            box.setAttribute('data-event-id', eventId);
            box.setAttribute('data-category', event.category);
            
            box.innerHTML = `
                <img src="${event.image}" alt="${event.title}" class="event-image">
                <div class="event-info">
                    <h3>${event.title}</h3>
                    <p class="date">${event.date} | ${event.time}</p>
                    <p>${event.venue}, ${event.location}</p>
                    <p class="price-display" style="font-weight: bold; color: #2ecc71;">Price: ₹${event.price.toLocaleString('en-IN')} INR</p> 
                    <a href="#" class="book-button ${isBooked ? 'booked-status' : ''}" data-event-id="${eventId}">
                        ${isBooked ? `VIEW TICKET (${bookedQuantity})` : 'BOOK NOW'}
                    </a>
                </div>
            `;
            
            box.querySelector('.book-button').addEventListener('click', (e) => {
                e.preventDefault();
                showDetailModal(eventId);
            });

            return box;
        }

        // ----------------------------------------------------------------------
        // NEW UTILITY: Function to shuffle an array (Fisher-Yates algorithm)
        // ----------------------------------------------------------------------
        function shuffleArray(array) {
            let newArray = [...array]; 
            for (let i = newArray.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [newArray[i], newArray[j]] = [newArray[j], newArray[i]]; 
            }
            return newArray;
        }


        // ----------------------------------------------------------------------
        // UPDATED: filterEvents now shuffles for the 'all' category
        // ----------------------------------------------------------------------
        function filterEvents(category) {
            let eventsToDisplay;
            
            if (category === 'all') {
                // If 'all' is selected, shuffle the entire list for a random display
                eventsToDisplay = shuffleArray(ALL_EVENTS); 
            } else {
                // Otherwise, just filter by category
                eventsToDisplay = ALL_EVENTS.filter(event => event.category === category);
            }
            
            eventsGrid.innerHTML = '';
            eventsToDisplay.forEach(event => {
                eventsGrid.appendChild(createEventBox(event));
            });
        }

        
        function renderBookings() {
            const userName = localStorage.getItem('userName');
            myBookingsGrid.innerHTML = ''; 

            if (!userName) {
                myBookingsGrid.innerHTML = '<p style="text-align: center; font-size: 1.2em; padding: 20px;">Please log in to view your booked tickets.</p>';
                return;
            }

            const bookedEventIds = Object.keys(bookedEvents).map(Number);
            const myBookedEvents = ALL_EVENTS.filter(event => bookedEventIds.includes(event.id));

            if (myBookedEvents.length === 0) {
                 myBookingsGrid.innerHTML = '<p style="text-align: center; font-size: 1.2em; padding: 20px;">You haven\'t booked any tickets yet. Start exploring!</p>';
            } else {
                myBookedEvents.forEach(event => {
                    myBookingsGrid.appendChild(createEventBox(event));
                });
            }
        }

        
        function updateTotalPrice() {
            const quantity = parseInt(ticketQuantityInput.value) || 0;
            const safeQuantity = Math.max(1, Math.min(10, quantity)); 
            
            const total = safeQuantity * currentEventPrice;
            totalPriceValue.textContent = `₹${total.toLocaleString('en-IN')} INR`; 
        }

        
        async function fetchMovieRating(title) {
            // API KEY
            const API_KEY = '719c96ec'; 
            // API KEY
            
            const url = `https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${API_KEY}`;

            detailRatingLine.style.display = 'block';
            detailRating.textContent = 'Loading...';

            try {
                const response = await fetch(url);
                const data = await response.json();
                
                if (data.Response === 'True' && data.imdbRating && data.imdbRating !== 'N/A') {
                    detailRating.textContent = `${data.imdbRating} / 10`;
                } else {
                    detailRating.textContent = 'Rating Not Found (N/A)';
                }
            } catch (error) {
                console.error("Error fetching rating:", error);
                detailRating.textContent = 'Error Fetching Rating';
            }
        }
    

        
        function showDetailModal(id) {
            const event = ALL_EVENTS.find(e => e.id === id);
            if (!event) return;

            const bookedQuantity = bookedEvents[id];
            const isBooked = !!bookedQuantity;
            
            currentEventPrice = event.price; 

            
            detailModal.setAttribute('data-current-event-id', id);
            detailTitle.textContent = event.title;
            detailVenue.textContent = event.venue;
            detailDate.textContent = event.date;
            detailTime.textContent = event.time;
            detailCategory.textContent = event.category.charAt(0).toUpperCase() + event.category.slice(1);
            detailPrice.textContent = `₹${event.price.toLocaleString('en-IN')} INR`;

            

            if (isBooked) {
                isBookedMessage.style.display = 'block';
                bookedQuantityDisplay.textContent = bookedQuantity;
                ticketQuantityGroup.style.display = 'none'; 
                totalPriceDisplay.style.display = 'none';    
                detailBookButton.textContent = 'View My Tickets'; 
            } else {
                isBookedMessage.style.display = 'none';
                ticketQuantityGroup.style.display = 'flex';
                totalPriceDisplay.style.display = 'block'; 
                detailBookButton.textContent = 'Book Now';
                ticketQuantityInput.value = 1; 
            }
            
            updateTotalPrice();
            detailBookButton.disabled = false;
            
            
            if (event.category === 'movies') {
                fetchMovieRating(event.title);
            } else {
                detailRatingLine.style.display = 'none'; 
            }
            

            openModal(detailModal);
        }

        

        
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                closeModal(authModal);
                closeModal(detailModal);
            });
        });
        
        
        ticketQuantityInput.addEventListener('input', updateTotalPrice);

        
        authButton.addEventListener('click', () => {
            if (localStorage.getItem('userName')) return;
            
            isSigningUp = true;
            authTitle.textContent = 'Sign Up';
            authSubmitButton.textContent = 'Sign Up';
            toggleLink.textContent = 'Log In';
            
            validationMessage.style.display = 'none';
            authForm.reset();
            updateRequiredFields(); 
            openModal(authModal);
        });
        
        

        logoutButton.addEventListener('click', () => {
            localStorage.clear(); 
            bookedEvents = {}; 
            updateAuthState();
            bookingsSection.classList.add('hidden');
            categoriesSection.classList.remove('hidden');
            upcomingEventsSection.classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            alert('You have been logged out successfully.');
        });
        
        

        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = authEmailInput.value;
            const password = authPasswordInput.value;
            
            if (password.length < 6) {
                validationMessage.textContent = 'Password must be at least 6 characters.';
                validationMessage.style.display = 'block';
                return;
            }
            
            if (isSigningUp) {
                const firstName = firstNameInput.value;
                const lastName = lastNameInput.value;
                const phoneNumber = phoneNumberInput.value;
                
                
                localStorage.setItem('userFirstName', firstName);
                localStorage.setItem('userLastName', lastName);
                localStorage.setItem('userPhoneNumber', phoneNumber);
                localStorage.setItem('userEmail', email);
                localStorage.setItem('userName', firstName); 

                alert('Sign Up Successful! Welcome to LiveTickets!');
            } else {
                

                localStorage.setItem('userEmail', email);
                localStorage.setItem('userName', email.split('@')[0]);
                
                alert('Log In Successful! Welcome back!');
            }
            
            validationMessage.style.display = 'none';
            closeModal(authModal);
            updateAuthState();
        });

        

        toggleLink.addEventListener('click', () => {
            isSigningUp = !isSigningUp;
            authTitle.textContent = isSigningUp ? 'Sign Up' : 'Log In';
            authSubmitButton.textContent = isSigningUp ? 'Sign Up' : 'Log In';
            toggleLink.textContent = isSigningUp ? 'Log In' : 'Sign Up';

            validationMessage.style.display = 'none';
            authForm.reset();
            updateRequiredFields(); 
        });

        
        categoryButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                
                const category = e.target.getAttribute('data-category');
                filterEvents(category);
                
                upcomingEventsSection.classList.remove('hidden');
                categoriesSection.classList.remove('hidden');
                bookingsSection.classList.add('hidden');
            });
        });
        
        

        exploreButton.addEventListener('click', () => {
            const activeButton = document.querySelector('.category-button.active');
            const activeCategory = activeButton ? activeButton.getAttribute('data-category') : 'all';
            filterEvents(activeCategory);
            upcomingEventsSection.scrollIntoView({ behavior: 'smooth' });
        });
        
        


        detailBookButton.addEventListener('click', () => {
            const eventId = parseInt(detailModal.getAttribute('data-current-event-id'));
            const quantity = parseInt(ticketQuantityInput.value);

            
            if (!localStorage.getItem('userName')) {
                alert('Please Log In or Sign Up to book tickets.');
                closeModal(detailModal);
                authButton.click(); 
                return;
            }
            
            
            if (bookedEvents[eventId]) {
                alert(`Viewing your ${bookedEvents[eventId]} ticket(s) for the event. (In a real app, this shows the QR code).`);
                closeModal(detailModal);
                return;
            }

            
            if (quantity < 1 || quantity > 10 || isNaN(quantity)) {
                alert("Please select a valid number of tickets (1 to 10).");
                return;
            }

            handleBookEvent(eventId, quantity, true); 
        });

        
        myBookingsNav.addEventListener('click', (e) => {
            e.preventDefault();
            if (!localStorage.getItem('userName')) {
                 alert('Please Log In to view your bookings.');
                 authButton.click(); 
                 return;
            }
            
            upcomingEventsSection.classList.add('hidden');
            categoriesSection.classList.add('hidden');
            bookingsSection.classList.remove('hidden');
            
            categoryButtons.forEach(btn => btn.classList.remove('active'));

            bookingsSection.scrollIntoView({ behavior: 'smooth' });
            
            renderBookings();
        });


        
        
        
        function handleBookEvent(id, quantity, closeDetailModal = false) {
            
            const event = ALL_EVENTS.find(e => e.id === id);
            
            if (closeDetailModal) {
                detailBookButton.textContent = 'Processing...';
                detailBookButton.disabled = true;
            }

            setTimeout(() => {
                const newQuantity = (bookedEvents[id] || 0) + quantity;
                const totalPaid = newQuantity * event.price; 

                bookedEvents[id] = newQuantity;
                localStorage.setItem('bookedEvents', JSON.stringify(bookedEvents));
                
                
                showCustomSuccessMessage();

                
                setTimeout(() => {
                    updateAuthState(); 
                    if (closeDetailModal) {
                        closeModal(detailModal);
                    }
                }, 3000); 

                
            }, 1000); 
        }

        
        document.addEventListener('DOMContentLoaded', () => {
            updateAuthState();
            filterEvents('all'); 
            updateRequiredFields(); 
        });
        function updateLocalStorageBookings() {
   
    localStorage.setItem('bookedEvents', JSON.stringify(bookedEvents));
}