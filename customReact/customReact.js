function customRender(reactElement,Elem){
    // const elem = document.createElement(reactElement.type)
    // elem.innerHTML = reactElement.children
    // elem.setAttribute('href',reactElement.props.href)
    // elem.setAttribute('target',reactElement.props.target)
    // Elem.appendChild(elem)

    // Using a better approach for the above work
    const elem = document.createElement(reactElement.type)
    elem.innerHTML = reactElement.children

    for (const prop in reactElement.props){
        if (prop === 'children') continue;
        elem.setAttribute(prop,reactElement.props[prop])
    }
    Elem.appendChild(elem)
}

const reactElement = {
    type: 'a',
    props: {
        href:'https://www.google.com',
        target: '_blank'

    },
    children: "Click me to visit google"
}

const Elem = document.querySelector('#root')

customRender(reactElement,Elem)



