from behave import Given, Then, When
from src.main.tasks.CargarDriver import CargarDriver
from src.main.page.CalculadoraPage import CalculadoraPage
from src.main.interaction.HacerClick import HacerClick
from question.ElementoEsVisible import ElementoEsVisible

# Mapa de dígito (texto) → Target del botón correspondiente en CalculadoraPage
_BOTONES_NUMERICOS = {
    "5": CalculadoraPage.BOTON_5,
}

@Given("usuario abre una calculadora")
def UsuarioAbreCalculadora(context):
    driver = CargarDriver()
    context.gestor = driver.Abrir("calculator")

@Then("valida la carga correcta de la calculadora")
def ValidaCargaCorrectaCalculadora(context):
    assert ElementoEsVisible(CalculadoraPage.BOTON_IGUAL, 3, 1.0).Verificar(context.gestor)\
        , "La Calculadora no cargó correctamente — el botón '" + CalculadoraPage.BOTON_IGUAL.alias + "' no es visible"

@When('usuario presiona el número "{numero}"')
def PresionarNumero(context, numero):
    target = _BOTONES_NUMERICOS.get(numero)
    assert target is not None, \
        f"El número '{numero}' no tiene un Target definido en CalculadoraPage. " \
        f"Números disponibles: {list(_BOTONES_NUMERICOS.keys())}"
    HacerClick(target).Ejecutar(context.gestor)

