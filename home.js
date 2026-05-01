      let hue = 204;
        let saturation = 100;
        let lightness = 50;
        
        const gradientArea = document.getElementById('gradientArea');
        const pickerCursor = document.getElementById('pickerCursor');
        const hueSlider = document.getElementById('hueSlider');
        const hueCursor = document.getElementById('hueCursor');
        const colorPreview = document.getElementById('colorPreview');
        const hexInput = document.getElementById('hexInput');
        
        function init() {
            // Set initial hue cursor position
            hueCursor.style.left = '60%';
            
            // Update gradient background
            updateGradientBackground();
            updateColor();
            
            // Add hex input event listener
            hexInput.addEventListener('input', handleHexInput);
            hexInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    hexInput.blur();
                }
            });
        }


        
        function handleHexInput(e) {
            let value = e.target.value.trim().toUpperCase();
            
            // Auto-add # if missing
            if (value && !value.startsWith('#')) {
                value = '#' + value;
                hexInput.value = value;
            }
            
            // Validate hex color
            const hexRegex = /^#[0-9A-F]{6}$/i;
            
            if (hexRegex.test(value)) {
                hexInput.classList.remove('invalid');
                setColorFromHex(value);
            } else if (value.length === 7) {
                hexInput.classList.add('invalid');
            } else {
                hexInput.classList.remove('invalid');
            }
        }
        
        function updateGradientBackground() {
            const hueColor = `hsl(${hue}, 100%, 50%)`;
            gradientArea.style.background = `
                linear-gradient(to bottom, rgba(0,0,0,0), rgb(0,0,0)),
                linear-gradient(to right, rgb(255,255,255), ${hueColor})
            `;
        }
        
        function updateColor() {
            const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
            colorPreview.style.backgroundColor = color;
            
            // Convert to RGB
            const rgb = hslToRgb(hue, saturation, lightness);
            const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
            
            hexInput.value = hex;
            hexInput.classList.remove('invalid');
        }
        
        // Gradient area click
        gradientArea.addEventListener('mousedown', function(e) {
            function handleMove(e) {
                const rect = gradientArea.getBoundingClientRect();
                let x = e.clientX - rect.left;
                let y = e.clientY - rect.top;
                
                x = Math.max(0, Math.min(x, rect.width));
                y = Math.max(0, Math.min(y, rect.height));
                
                saturation = Math.round((x / rect.width) * 100);
                lightness = Math.round(100 - (y / rect.height) * 100);
                
                pickerCursor.style.left = x + 'px';
                pickerCursor.style.top = y + 'px';
                
                updateColor();
            }
            
            handleMove(e);
            
            function stopMove() {
                document.removeEventListener('mousemove', handleMove);
                document.removeEventListener('mouseup', stopMove);
            }
            
            document.addEventListener('mousemove', handleMove);
            document.addEventListener('mouseup', stopMove);
        });
        
        // Hue slider click
        hueSlider.addEventListener('mousedown', function(e) {
            function handleMove(e) {
                const rect = hueSlider.getBoundingClientRect();
                let x = e.clientX - rect.left;
                x = Math.max(0, Math.min(x, rect.width));
                
                hue = Math.round((x / rect.width) * 360);
                hueCursor.style.left = x + 'px';
                
                updateGradientBackground();
                updateColor();
            }
            
            handleMove(e);
            
            function stopMove() {
                document.removeEventListener('mousemove', handleMove);
                document.removeEventListener('mouseup', stopMove);
            }
            
            document.addEventListener('mousemove', handleMove);
            document.addEventListener('mouseup', stopMove);
        });
        
        function setColorFromHex(hex) {
            const rgb = hexToRgb(hex);
            if (!rgb) return;
            
            const hsl = rgbToHsl2(rgb.r, rgb.g, rgb.b);
            
            hue = hsl.h;
            saturation = hsl.s;
            lightness = hsl.l;
            
            // Update cursor positions
            const hueRect = hueSlider.getBoundingClientRect();
            hueCursor.style.left = (hue / 360) * hueRect.width + 'px';
            
            const gradRect = gradientArea.getBoundingClientRect();
            pickerCursor.style.left = (saturation / 100) * gradRect.width + 'px';
            pickerCursor.style.top = (1 - lightness / 100) * gradRect.height + 'px';
            
            updateGradientBackground();
            
            // Update preview without calling updateColor to avoid input loop
            const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
            colorPreview.style.backgroundColor = color;
        }
        
        function hslToRgb(h, s, l) {
            s /= 100;
            l /= 100;
            const k = n => (n + h / 30) % 12;
            const a = s * Math.min(l, 1 - l);
            const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
            return {
                r: Math.round(255 * f(0)),
                g: Math.round(255 * f(8)),
                b: Math.round(255 * f(4))
            };
        }
        
        function rgbToHex(r, g, b) {
            return '#' + [r, g, b].map(x => {
                const hex = x.toString(16);
                return hex.length === 1 ? '0' + hex : hex;
            }).join('').toUpperCase();
        }
        
        function hexToRgb(hex) {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : null;
        }
        
        function rgbToHsl2(r, g, b) {
            r /= 255;
            g /= 255;
            b /= 255;
            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            let h, s, l = (max + min) / 2;
            
            if (max === min) {
                h = s = 0;
            } else {
                const d = max - min;
                s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                switch (max) {
                    case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                    case g: h = ((b - r) / d + 2) / 6; break;
                    case b: h = ((r - g) / d + 4) / 6; break;
                }
            }
            
            return {
                h: Math.round(h * 360),
                s: Math.round(s * 100),
                l: Math.round(l * 100)
            };
        }









        
        
        function copyToClipboard() {
            const text = hexInput.value;
            
            navigator.clipboard.writeText(text).then(() => {
                const btn = event.target;
                const originalText = btn.textContent;
                btn.textContent = '✓ Copied!';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove('copied');
                }, 1500);
            });
        }
        
        init();


 