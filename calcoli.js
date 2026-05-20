function calcolac(c,d){
	let c
	c = c + (c/d)*100;
	return c;
}

function calcolas(po,ps){
	let s;
	let prezzo;
	s = calcolac(po, ps);
	prezzo = po - s;
	return s;
}

function calcolai(po,pi){
	let aumentoprenzo;
	let iva;
	iva = calcolac(po,pi);
	aumentoprezzo = po + pi;
}

module.export = {
	 calcolac,
	 calcolas,
	 calcolai
};

