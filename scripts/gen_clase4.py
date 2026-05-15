"""
gen_clase4.py  —  Genera el contenido correcto de clase4.tex (Capas ISTQB)
Ejecutar desde la raíz del proyecto:  python scripts/gen_clase4.py
"""
import shutil
from pathlib import Path

DEST = Path("Materiales_Docs/AUTO PYTHON DESKTOP/clase4.tex")

CONTENT = r'''\documentclass[aspectratio=169]{beamer}

\usetheme{Madrid}
\usecolortheme{default}

\definecolor{primaryblue}{RGB}{0,102,204}
\definecolor{accentgreen}{RGB}{0,153,102}
\definecolor{warningorange}{RGB}{255,153,51}
\definecolor{premiumgold}{RGB}{255,193,7}
\definecolor{deepgray}{RGB}{52,58,64}
\definecolor{lightgray}{RGB}{248,249,250}
\definecolor{successgreen}{RGB}{40,167,69}
\definecolor{dangerred}{RGB}{220,53,69}
\definecolor{purplecolor}{RGB}{153,51,255}
\definecolor{cyancolor}{RGB}{0,172,193}

\setbeamercolor{structure}{fg=primaryblue}
\setbeamercolor{frametitle}{bg=primaryblue,fg=white}
\setbeamercolor{title}{fg=primaryblue}
\setbeamercolor{author}{fg=deepgray}
\setbeamercolor{institute}{fg=deepgray}
\setbeamercolor{date}{fg=deepgray}
\setbeamercolor{item}{fg=primaryblue}
\setbeamercolor{enumerate item}{fg=primaryblue}

\usepackage[utf8]{inputenc}
\usepackage[spanish]{babel}
\usepackage{graphicx}
\usepackage{tikz}
\usetikzlibrary{shapes.geometric,arrows,positioning,shadows,decorations.pathmorphing,backgrounds,calc}
\usepackage{fontawesome}
\usepackage{amsmath}
\usepackage{booktabs}
\usepackage{hyperref}
\usepackage{multicol}
\usepackage{enumitem}
\usepackage{xcolor}
\usepackage{tcolorbox}
\usepackage{colortbl}

\usepackage{eso-pic}
\graphicspath{{../assets/images/}}

\newtcolorbox{advantagebox}{
	colback=successgreen!10,
	colframe=successgreen,
	boxrule=1pt,
	arc=3pt,
	left=5pt, right=5pt, top=5pt, bottom=5pt
}
\newtcolorbox{disadvantagebox}{
	colback=dangerred!10,
	colframe=dangerred,
	boxrule=1pt,
	arc=3pt,
	left=5pt, right=5pt, top=5pt, bottom=5pt
}
\newtcolorbox{infobox}{
	colback=primaryblue!10,
	colframe=primaryblue,
	boxrule=1pt,
	arc=3pt,
	left=5pt, right=5pt, top=5pt, bottom=5pt
}
\newtcolorbox{warningbox}{
	colback=warningorange!10,
	colframe=warningorange,
	boxrule=1pt,
	arc=3pt,
	left=5pt, right=5pt, top=5pt, bottom=5pt
}
\newtcolorbox{keybox}{
	colback=premiumgold!15,
	colframe=premiumgold!80!black,
	boxrule=1pt,
	arc=3pt,
	left=5pt, right=5pt, top=5pt, bottom=5pt
}

\title[Automatizaci\'on Python Desktop]{CLASE 4 - Capas ISTQB en el Framework Python Desktop}
\subtitle{\faGraduationCap\ Curso de Automatizaci\'on Python para Aplicaciones Desktop}
\author[Carlos Gamarra]{Ingeniero de Automatizaci\'on\\{\large \textbf{Carlos Gamarra}}\inst{1}}

\begin{document}
	\date{\faCalendar\ 28 de Enero del 2026}

	%% ===========================
	%% PORTADA
	%% ===========================
	\begin{frame}[plain]
		\begin{tikzpicture}[remember picture,overlay]
			\fill[white] (current page.south west) rectangle (current page.north east);
			\fill[primaryblue!92!black]
				(current page.north west) --
				([xshift=10cm]current page.north west) --
				([xshift=5.5cm]current page.south west) --
				(current page.south west) -- cycle;
			\fill[premiumgold]
				([xshift=10cm]current page.north west) --
				([xshift=10.5cm]current page.north west) --
				([xshift=6.0cm]current page.south west) --
				([xshift=5.5cm]current page.south west) -- cycle;
			\fill[accentgreen!85]
				([xshift=10.5cm]current page.north west) --
				([xshift=11.0cm]current page.north west) --
				([xshift=6.5cm]current page.south west) --
				([xshift=6.0cm]current page.south west) -- cycle;
			\fill[deepgray!12]
				(current page.south west) rectangle ([yshift=1.0cm]current page.south east);
			\node[text=premiumgold, font=\scriptsize\bfseries\sffamily, anchor=west]
				at ([xshift=0.55cm, yshift=1.8cm]current page.west) {C\ L\ A\ S\ E};
			\node[text=white, font=\fontsize{90}{90}\selectfont\bfseries, anchor=west]
				at ([xshift=0.4cm, yshift=0.0cm]current page.west) {4};
			\draw[premiumgold!70, line width=1.5pt]
				([xshift=0.55cm, yshift=-1.5cm]current page.west) --
				([xshift=4.8cm, yshift=-1.5cm]current page.west);
			\node[text=white!55, font=\tiny\sffamily, anchor=west]
				at ([xshift=0.55cm, yshift=-1.9cm]current page.west)
				{\faGraduationCap\ AUTOMATIZACI\'ON PYTHON PARA APLICACIONES DESKTOP};
			\node[text=deepgray!50, font=\tiny\bfseries\sffamily, anchor=west]
				at ([xshift=11.8cm, yshift=2.5cm]current page.west)
				{CURSO DE AUTOMATIZACI\'ON DESKTOP};
			\node[text=primaryblue!90!black, font=\large\bfseries, anchor=west, text width=7.5cm]
				at ([xshift=11.6cm, yshift=1.4cm]current page.west)
				{Capas ISTQB\\ en el Framework\\ Python Desktop};
			\draw[accentgreen, line width=2pt]
				([xshift=11.6cm, yshift=0.3cm]current page.west) --
				([xshift=16.0cm, yshift=0.3cm]current page.west);
			\node[text=deepgray, font=\small, anchor=west]
				at ([xshift=11.6cm, yshift=-0.35cm]current page.west)
				{\faUser\ Carlos Gamarra};
			\node[text=deepgray!70, font=\scriptsize, anchor=west]
				at ([xshift=11.6cm, yshift=-0.95cm]current page.west)
				{Ingeniero de Automatizaci\'on};
			\node[text=deepgray!60, font=\scriptsize, anchor=west]
				at ([xshift=11.6cm, yshift=-1.5cm]current page.west)
				{\faCalendar\ 28 de Enero del 2026};
		\end{tikzpicture}
	\end{frame}

	%% ===========================
	%% TABLA DE CONTENIDOS
	%% ===========================
	\begin{frame}{Contenido}
		\tableofcontents
	\end{frame}

	\AtBeginSection[]{
		\begin{frame}{Contenido}
			\tableofcontents[currentsection, sectionstyle=show/shaded, subsectionstyle=show/show/shaded]
		\end{frame}
	}
	\AtBeginSubsection[]{
		\begin{frame}{Contenido}
			\tableofcontents[currentsection, sectionstyle=show/shaded, subsectionstyle=show/shaded/hide]
		\end{frame}
	}

	%% ===========================
	%% SECCI\'ON 4.1
	%% ===========================
	\section{\texorpdfstring{\faCubes}{} 4.1 Modelo de Capas ISTQB CTAL-TAE v2.0}

	\subsection{\texorpdfstring{\faCubes}{} 4.1.1 Las Tres Capas del Framework}

	\begin{frame}{\faCubes\ Las Capas del Framework seg\'un ISTQB CTAL-TAE v2.0}
		\begin{infobox}
			\textbf{\faInfoCircle\ ISTQB CTAL-TAE v2.0} define tres capas en un framework de automatizaci\'on. Cada capa tiene una responsabilidad \'unica y \textbf{no debe mezclarse con las otras}.
		\end{infobox}
		\begin{center}
			\begin{tikzpicture}[scale=0.9]
				\draw[fill=primaryblue!20, rounded corners=5pt] (0,3.8) rectangle (14.0,5.4);
				\node[font=\small\bfseries, text=primaryblue] at (7.0,5.1)
					{\faFileText\ Guiones de Prueba \normalfont\scriptsize (Test Script Layer)};
				\node[font=\scriptsize, align=center] at (7.0,4.35)
					{\texttt{test/resources/features/} $\cdot$ \texttt{test/steps/} $\cdot$ \texttt{test/environment.py} $\cdot$ \texttt{behave.ini}};
				\draw[fill=premiumgold!25, rounded corners=5pt] (0,2.0) rectangle (14.0,3.6);
				\node[font=\small\bfseries, text=premiumgold!80!black] at (7.0,3.3)
					{\faWrench\ Librer\'ias Base \normalfont\scriptsize (Support Libraries Layer)};
				\node[font=\scriptsize, align=center] at (7.0,2.6)
					{\texttt{main/hooks/} $\cdot$ \texttt{main/util/} $\cdot$ \texttt{config/settings-*.yaml} $\cdot$ \texttt{requirements.txt}};
				\draw[fill=successgreen!20, rounded corners=5pt] (0,0.2) rectangle (14.0,1.8);
				\node[font=\small\bfseries, text=successgreen!80!black] at (7.0,1.5)
					{\faBuilding\ L\'ogica de Negocio \normalfont\scriptsize (Business Logic Layer)};
				\node[font=\scriptsize, align=center] at (7.0,0.9)
					{\texttt{main/page/} $\cdot$ \texttt{main/tasks/} $\cdot$ \texttt{main/interaction/} $\cdot$ \texttt{main/question/} $\cdot$ \textit{todo lo espec\'ifico del SUT}};
			\end{tikzpicture}
		\end{center}
	\end{frame}

	\begin{frame}{\faCubes\ \textquestiondown Por Qu\'e Separar en Tres Capas?}
		\begin{warningbox}
			\textbf{\faExclamationTriangle\ Principio:} Solo la capa de \textbf{L\'ogica de Negocio} conoce al SUT (Sistema Bajo Prueba). Las otras dos capas son \textbf{gen\'ericas y reutilizables} en cualquier proyecto Python Desktop.
		\end{warningbox}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{advantagebox}
				\textbf{\faCheckCircle\ Ventajas de las Capas}
				\begin{itemize}[label=\textcolor{successgreen}{\faCheck}, leftmargin=*]
					\item \textbf{Mantenimiento localizado}: un cambio de localizador solo toca \texttt{page/}
					\item \textbf{Reutilizaci\'on}: \texttt{hooks/} y \texttt{util/} sirven para cualquier app
					\item \textbf{Lectura}: los steps se leen como lenguaje de negocio
					\item \textbf{Testabilidad}: cada capa puede verificarse por separado
				\end{itemize}
			\end{advantagebox}
			\column{0.5\textwidth}
			\begin{center}
				\begin{tikzpicture}[scale=0.85]
					\draw[fill=primaryblue!20, rounded corners=4pt] (0,4.5) rectangle (5.5,5.5);
					\node[font=\scriptsize\bfseries] at (2.75,5.25) {\faFileText\ steps/ + features/};
					\node[font=\tiny, align=center] at (2.75,4.75) {Orquestan sin l\'ogica t\'ecnica};
					\draw[->, thick, primaryblue] (2.75,4.5) -- (2.75,4.0);
					\draw[fill=premiumgold!25, rounded corners=4pt] (0,3.0) rectangle (5.5,4.0);
					\node[font=\scriptsize\bfseries] at (2.75,3.7) {\faWrench\ hooks/ + util/ + config/};
					\node[font=\tiny, align=center] at (2.75,3.25) {Soporte transversal --- sin conocer el SUT};
					\draw[->, thick, premiumgold!80!black] (2.75,3.0) -- (2.75,2.5);
					\draw[fill=successgreen!20, rounded corners=4pt] (0,1.5) rectangle (5.5,2.5);
					\node[font=\scriptsize\bfseries] at (2.75,2.25) {\faBuilding\ page/ tasks/ interaction/ question/};
					\node[font=\tiny, align=center] at (2.75,1.75) {Conoce el SUT: localizadores y acciones};
					\draw[->, thick, successgreen] (2.75,1.5) -- (2.75,1.0);
					\draw[fill=deepgray!15, rounded corners=4pt] (0,0.0) rectangle (5.5,1.0);
					\node[font=\scriptsize\bfseries] at (2.75,0.7) {\faDesktop\ Aplicaci\'on Desktop (SUT)};
					\node[font=\tiny] at (2.75,0.25) {Calculadora, ERP, etc.};
				\end{tikzpicture}
			\end{center}
		\end{columns}
	\end{frame}

	%% ===========================
	%% SECCI\'ON 4.2
	%% ===========================
	\section{\texorpdfstring{\faFileText}{} 4.2 Capa Guiones de Prueba}

	\subsection{\texorpdfstring{\faFileText}{} 4.2.1 features/ y behave.ini}

	\begin{frame}{\faFileText\ Guiones de Prueba: \texttt{features/} --- Gherkin}
		\vspace{-0.8em}
		\begin{keybox}
			\textbf{\faInfoCircle\ Responsabilidad:} El archivo \texttt{.feature} \textbf{solo describe comportamiento} en lenguaje de negocio (Gherkin). No importa clases Python, no llama al driver, \textbf{no conoce el SUT}.
		\end{keybox}
		\begin{columns}
			\column{0.55\textwidth}
			\textbf{\faCode\ test/resources/features/calculadora.feature:}
			\begin{keybox}
				\small
				\texttt{\# language: es}\\[-1pt]
				\texttt{Funcionalidad: Calculadora b\'asica}\\[-1pt]
				\texttt{\ \ Como QA Automation}\\[-1pt]
				\texttt{\ \ Quiero verificar operaciones}\\[-1pt]
				\texttt{\ \ Para validar el comportamiento}\\[3pt]
				\texttt{\ \ Escenario: Suma de dos n\'umeros}\\[-1pt]
				\texttt{\ \ \ \ Dado que la calculadora est\'a abierta}\\[-1pt]
				\texttt{\ \ \ \ Cuando ingreso 5 y 3}\\[-1pt]
				\texttt{\ \ \ \ Entonces el resultado es 8}
			\end{keybox}
			\column{0.45\textwidth}
			\begin{center}
				\begin{tikzpicture}[scale=0.9]
					\draw[fill=primaryblue!20, rounded corners=4pt] (0,4.5) rectangle (5.0,5.3);
					\node[font=\scriptsize\bfseries] at (2.5,5.0) {\faBuilding\ \texttt{Funcionalidad:}};
					\node[font=\tiny] at (2.5,4.65) {Descripci\'on de la capacidad del SUT};
					\draw[fill=accentgreen!20, rounded corners=3pt] (0.2,3.3) rectangle (4.8,4.3);
					\node[font=\scriptsize\bfseries] at (2.5,4.05) {\faList\ \texttt{Escenario:}};
					\node[font=\tiny] at (2.5,3.65) {Un caso de prueba concreto};
					\draw[fill=premiumgold!20, rounded corners=3pt] (0.4,1.6) rectangle (4.6,3.1);
					\node[font=\scriptsize\bfseries, text=accentgreen!70!black] at (2.5,2.85) {\texttt{Dado que...}};
					\node[font=\scriptsize, text=primaryblue] at (2.5,2.5) {\texttt{Cuando...}};
					\node[font=\scriptsize, text=dangerred] at (2.5,2.15) {\texttt{Entonces...}};
					\node[font=\tiny] at (2.5,1.85) {Precondici\'on / Acci\'on / Verificaci\'on};
				\end{tikzpicture}
			\end{center}
		\end{columns}
	\end{frame}

	\begin{frame}{\faWrench\ Guiones de Prueba: \texttt{behave.ini} y \texttt{environment.py}}
		\begin{columns}[t]
			\column{0.5\textwidth}
			\textbf{\faGears\ behave.ini --- Configuraci\'on de Behave:}
			\begin{keybox}
				\small
				\texttt{[behave]}\\[-1pt]
				\texttt{\# D\'onde buscar .feature}\\[-1pt]
				\texttt{paths = src/test/resources/features}\\[3pt]
				\texttt{default\_format = pretty}\\[3pt]
				\texttt{\# Logs visibles en consola}\\[-1pt]
				\texttt{stdout\_capture = False}\\[-1pt]
				\texttt{stderr\_capture = False}\\[-1pt]
				\texttt{log\_capture\ \ \ = False}\\[3pt]
				\texttt{show\_skipped = True}
			\end{keybox}
			\column{0.5\textwidth}
			\textbf{\faCode\ environment.py --- Punto de entrada:}
			\begin{keybox}
				\small
				\texttt{from main.hooks.HooksCicloVida}\\[-1pt]
				\texttt{\ \ import HooksCicloVida}\\[3pt]
				\texttt{def after\_scenario(}\\[-1pt]
				\texttt{\ \ context, scenario):}\\[-1pt]
				\texttt{\ \ HooksCicloVida.}\\[-1pt]
				\texttt{\ \ \ despues\_de\_escenario(}\\[-1pt]
				\texttt{\ \ \ \ context, scenario)}\\[3pt]
				\texttt{def after\_all(context):}\\[-1pt]
				\texttt{\ \ HooksCicloVida.}\\[-1pt]
				\texttt{\ \ \ despues\_de\_todo(context)}
			\end{keybox}
			\begin{infobox}
				\textbf{\faInfoCircle\ Separaci\'on:} \texttt{environment.py} \textbf{solo delega} a \texttt{HooksCicloVida}. La l\'ogica real est\'a en la capa de Librer\'ias Base.
			\end{infobox}
		\end{columns}
	\end{frame}

	\subsection{\texorpdfstring{\faCode}{} 4.2.2 steps/ --- Step Definitions}

	\begin{frame}{\faCode\ Guiones de Prueba: \texttt{steps/} --- Mapeo Gherkin $\rightarrow$ Framework}
		\vspace{-0.8em}
		\begin{infobox}
			\textbf{\faInfoCircle\ Responsabilidad:} Los steps mapean cada l\'inea Gherkin a una llamada de la \textbf{capa L\'ogica de Negocio}. Un step \textbf{no contiene l\'ogica de automatizaci\'on}, solo orquesta.
		\end{infobox}
		\begin{keybox}
			\small
			\texttt{from behave import given, when, then}\\[-1pt]
			\texttt{from main.tasks.CargarDriver import CargarDriver}\\[-1pt]
			\texttt{from main.interaction.HacerClick import HacerClick}\\[-1pt]
			\texttt{from main.question.ElementoEsVisible import ElementoEsVisible}\\[-1pt]
			\texttt{from main.page.CalculadoraPage import CalculadoraPage}\\[3pt]
			\texttt{@given('que la calculadora est\'a abierta')}\\[-1pt]
			\texttt{def step\_abrir(context):}\\[-1pt]
			\texttt{\ \ context.gestor = CargarDriver().Abrir('calculator')}\\[3pt]
			\texttt{@when('ingreso \{numero\_a\} y \{numero\_b\}')}\\[-1pt]
			\texttt{def step\_ingresar(context, numero\_a, numero\_b):}\\[-1pt]
			\texttt{\ \ HacerClick(CalculadoraPage.BOTON\_5).Ejecutar(context.gestor)}\\[3pt]
			\texttt{@then('el resultado es \{resultado\}')}\\[-1pt]
			\texttt{def step\_verificar(context, resultado):}\\[-1pt]
			\texttt{\ \ assert ElementoEsVisible(CalculadoraPage.RESULTADO).Verificar(context.gestor)}
		\end{keybox}
	\end{frame}

	%% ===========================
	%% SECCI\'ON 4.3
	%% ===========================
	\section{\texorpdfstring{\faWrench}{} 4.3 Capa Librer\'ias Base}

	\subsection{\texorpdfstring{\faWrench}{} 4.3.1 hooks/ y util/}

	\begin{frame}{\faWrench\ Librer\'ias Base: \texttt{hooks/HooksCicloVida.py}}
		\begin{infobox}
			\textbf{\faInfoCircle\ Responsabilidad:} Controla el \textbf{ciclo de vida de la suite}. Se ejecuta \textbf{antes y despu\'es} de cada escenario, garantizando que la app se cierre siempre --- aunque el test falle.
		\end{infobox}
		\begin{columns}
			\column{0.6\textwidth}
			\begin{keybox}
				\small
				\texttt{class HooksCicloVida:}\\[2pt]
				\texttt{\ \ @staticmethod}\\[-1pt]
				\texttt{\ \ def despues\_de\_escenario(}\\[-1pt]
				\texttt{\ \ \ \ context, scenario) -> None:}\\[-1pt]
				\texttt{\ \ \ \ if hasattr(context, 'gestor'):}\\[-1pt]
				\texttt{\ \ \ \ \ \ context.gestor.CerrarTodo()}\\[3pt]
				\texttt{\ \ @staticmethod}\\[-1pt]
				\texttt{\ \ def despues\_de\_todo(}\\[-1pt]
				\texttt{\ \ \ \ context) -> None:}\\[-1pt]
				\texttt{\ \ \ \ if hasattr(context, 'gestor'):}\\[-1pt]
				\texttt{\ \ \ \ \ \ try:}\\[-1pt]
				\texttt{\ \ \ \ \ \ \ \ context.gestor.CerrarTodo()}\\[-1pt]
				\texttt{\ \ \ \ \ \ except Exception:}\\[-1pt]
				\texttt{\ \ \ \ \ \ \ \ pass}
			\end{keybox}
			\column{0.38\textwidth}
			\begin{advantagebox}
				\textbf{\faCheckCircle\ \textquestiondown Por qu\'e separar?}
				\begin{itemize}[label=\textcolor{successgreen}{\faCheck}, leftmargin=*]
					\item \texttt{environment.py} solo delega
					\item La l\'ogica real es reutilizable
					\item Si \texttt{after\_scenario} falla, \texttt{despues\_de\_todo} cierra igual
				\end{itemize}
			\end{advantagebox}
			\begin{warningbox}
				\textbf{\faExclamationTriangle\ Sin este hook:} la app quedar\'ia en memoria entre escenarios, causando falsos positivos.
			\end{warningbox}
		\end{columns}
	\end{frame}

	\begin{frame}{\faWrench\ Librer\'ias Base: \texttt{util/} --- Helpers del Framework}
		\vspace{-0.8em}
		\begin{infobox}
			\textbf{\faInfoCircle\ util/:} Utilidades transversales que \textbf{no conocen al SUT}. Son reutilizables en cualquier proyecto. Ninguna otra capa debe duplicar su l\'ogica.
		\end{infobox}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{keybox}
				\textbf{\faMap\ util/Target.py}\\[2pt]
				Descriptor inmutable de un elemento UI:
				\begin{itemize}[label=\textcolor{primaryblue}{\faArrowRight}, leftmargin=*]
					\item \texttt{.alias} --- nombre legible
					\item \texttt{.auto\_id} --- localizador UIA
					\item \texttt{.ventana} --- nombre de ventana
					\item \texttt{.ObtenerElemento(gestor)} --- resuelve en runtime
				\end{itemize}
			\end{keybox}
			\begin{keybox}
				\textbf{\faCog\ util/LectorConfiguracion.py}\\[2pt]
				Lee \texttt{settings-\{entorno\}.yaml}:\\[2pt]
				\texttt{LectorConfiguracion}\\
				\texttt{\ .EstablecerEntorno("dev")}\\
				\texttt{LectorConfiguracion}\\
				\texttt{\ .ObtenerApp("calculator")}
			\end{keybox}
			\column{0.5\textwidth}
			\begin{advantagebox}
				\textbf{\faCog\ util/GestionEntorno.py}\\[2pt]
				Lee la variable de entorno \texttt{TEST\_ENV} (\texttt{dev} / \texttt{qa}) y selecciona el archivo de configuraci\'on correspondiente.
			\end{advantagebox}
			\begin{infobox}
				\textbf{\faLightbulbO\ Regla de Dise\~no:}\\
				Ning\'un archivo fuera de \texttt{util/} debe leer YAML directamente ni acceder a \texttt{os.environ}. Todo pasa por los helpers de \texttt{util/}.
			\end{infobox}
		\end{columns}
	\end{frame}

	\subsection{\texorpdfstring{\faCog}{} 4.3.2 config/ y requirements.txt}

	\begin{frame}{\faCog\ Librer\'ias Base: \texttt{config/settings-*.yaml} y \texttt{requirements.txt}}
		\begin{columns}[t]
			\column{0.5\textwidth}
			\textbf{\faCog\ config/settings-dev.yaml:}
			\begin{keybox}
				\small
				\texttt{applications:}\\[-1pt]
				\texttt{\ \ calculator:}\\[-1pt]
				\texttt{\ \ \ \ executable: "calc.exe"}\\[-1pt]
				\texttt{\ \ \ \ title\_regex: "Calculadora|Calculator"}\\[-1pt]
				\texttt{\ \ \ \ backend: "uia"}\\[-1pt]
				\texttt{\ \ \ \ launch\_timeout: 10}\\[-1pt]
				\texttt{\ \ \ \ window\_timeout: 15}\\[3pt]
				\texttt{\ \ notepad:}\\[-1pt]
				\texttt{\ \ \ \ executable: "notepad.exe"}\\[-1pt]
				\texttt{\ \ \ \ title\_regex: ".*Notepad.*"}
			\end{keybox}
			\begin{infobox}
				\textbf{\faInfoCircle\ settings-qa.yaml} apunta a la app en el ambiente QA. El c\'odigo Python no cambia --- solo el YAML.
			\end{infobox}
			\column{0.5\textwidth}
			\textbf{\faCode\ requirements.txt:}
			\begin{keybox}
				\texttt{pywinauto}\\[-1pt]
				\texttt{behave}\\[-1pt]
				\texttt{allure-behave}\\[-1pt]
				\texttt{PyYAML}\\[-1pt]
				\texttt{pytest}\\[4pt]
				\texttt{\# Instalar todo:}\\[-1pt]
				\texttt{pip install -r requirements.txt}
			\end{keybox}
			\begin{advantagebox}
				\textbf{\faCheckCircle\ Separaci\'on dev/qa:}
				\begin{itemize}[label=\textcolor{successgreen}{\faCheck}, leftmargin=*]
					\item \texttt{settings-dev.yaml} $\rightarrow$ local
					\item \texttt{settings-qa.yaml} $\rightarrow$ servidor QA
					\item Seleccionado por \texttt{TEST\_ENV} en la Run Configuration
				\end{itemize}
			\end{advantagebox}
		\end{columns}
	\end{frame}

	%% ===========================
	%% SECCI\'ON 4.4
	%% ===========================
	\section{\texorpdfstring{\faBuilding}{} 4.4 Capa L\'ogica de Negocio}

	\subsection{\texorpdfstring{\faBuilding}{} 4.4.1 page/ y tasks/ --- Targets y Acciones Generales}

	\begin{frame}{\faBuilding\ L\'ogica de Negocio: \texttt{page/} --- Targets del SUT}
		\begin{infobox}
			\textbf{\faInfoCircle\ Responsabilidad:} \texttt{page/} centraliza todos los \textbf{localizadores del SUT}. Si un localizador cambia, se actualiza en un \'unico lugar. Implementado en Clase 3 con \texttt{Target}.
		\end{infobox}
		\begin{columns}
			\column{0.55\textwidth}
			\begin{keybox}
				\small
				\texttt{class CalculadoraPage:}\\[-1pt]
				\texttt{\ \ \# Cat\'alogo de Targets del SUT}\\[3pt]
				\texttt{\ \ BOTON\_IGUAL: Final = Target}\\[-1pt]
				\texttt{\ \ \ .ConNombre("Bot\'on Igual (=)")}\\[-1pt]
				\texttt{\ \ \ .EnVentana("calculator")}\\[-1pt]
				\texttt{\ \ \ .ConLocalizador(}\\[-1pt]
				\texttt{\ \ \ \ auto\_id="equalButton",}\\[-1pt]
				\texttt{\ \ \ \ control\_type="Button")}\\[3pt]
				\texttt{\ \ BOTON\_5: Final = Target}\\[-1pt]
				\texttt{\ \ \ .ConNombre("Bot\'on 5")}\\[-1pt]
				\texttt{\ \ \ .EnVentana("calculator")}\\[-1pt]
				\texttt{\ \ \ .ConLocalizador(}\\[-1pt]
				\texttt{\ \ \ \ auto\_id="num5Button",}\\[-1pt]
				\texttt{\ \ \ \ control\_type="Button")}
			\end{keybox}
			\column{0.43\textwidth}
			\begin{warningbox}
				\textbf{\faExclamationTriangle\ Reglas de page/:}
				\begin{itemize}[label=\textcolor{warningorange}{\faBullseye}, leftmargin=*]
					\item Solo instancias de \texttt{Target} con \texttt{Final}
					\item Sin \texttt{\_\_init\_\_}, sin driver, sin l\'ogica
					\item Un Page por ventana o panel de la app
					\item Las Tasks reciben estos Targets
				\end{itemize}
			\end{warningbox}
			\begin{keybox}
				\textbf{\faKey\ Impacto ISTQB:}\\
				Solo la capa L\'ogica de Negocio conoce los localizadores del SUT. \textbf{Los Guiones y Librer\'ias Base son independientes del SUT.}
			\end{keybox}
		\end{columns}
	\end{frame}

	\begin{frame}{\faBuilding\ L\'ogica de Negocio: \texttt{tasks/CargarDriver.py}}
		\begin{infobox}
			\textbf{\faInfoCircle\ Responsabilidad:} Una \textbf{Task} representa \textbf{qu\'e hace el usuario a nivel funcional}. \texttt{CargarDriver} abre la aplicaci\'on y retorna el gestor (driver de pywinauto).
		\end{infobox}
		\begin{columns}
			\column{0.6\textwidth}
			\begin{keybox}
				\small
				\texttt{class CargarDriver:}\\[-1pt]
				\texttt{\ \ def \_\_init\_\_(self):}\\[-1pt]
				\texttt{\ \ \ \ entorno = os.getenv("TEST\_ENV")}\\[-1pt]
				\texttt{\ \ \ \ if entorno:}\\[-1pt]
				\texttt{\ \ \ \ \ \ LectorConfiguracion}\\[-1pt]
				\texttt{\ \ \ \ \ \ \ .EstablecerEntorno(entorno)}\\[-1pt]
				\texttt{\ \ \ \ self.gestor = GestorDriverEscritorio()}\\[3pt]
				\texttt{\ \ def Abrir(self, nombre\_app: str)}\\[-1pt]
				\texttt{\ \ \ \ \ \ -> GestorDriverEscritorio:}\\[-1pt]
				\texttt{\ \ \ \ self.gestor.IniciarAplicacion(}\\[-1pt]
				\texttt{\ \ \ \ \ nombre\_app)}\\[-1pt]
				\texttt{\ \ \ \ return self.gestor}
			\end{keybox}
			\column{0.38\textwidth}
			\begin{advantagebox}
				\textbf{\faCheckCircle\ Uso en el step \texttt{Dado que:}}\\[4pt]
				\texttt{context.gestor =}\\
				\texttt{\ CargarDriver().Abrir(}\\
				\texttt{\ \ 'calculator')}\\[4pt]
				El \texttt{context.gestor} se pasa a todas las Interactions y Questions del escenario.
			\end{advantagebox}
			\begin{infobox}
				\textbf{\faKey\ Nombre de la app} (\texttt{'calculator'}) es la clave en \texttt{settings-dev.yaml} --- no una ruta al .exe.
			\end{infobox}
		\end{columns}
	\end{frame}

	\subsection{\texorpdfstring{\faMousePointer}{} 4.4.2 interaction/ y question/ --- Acciones At\'omicas y Verificaciones}

	\begin{frame}{\faMousePointer\ L\'ogica de Negocio: \texttt{interaction/HacerClick.py}}
		\begin{infobox}
			\textbf{\faInfoCircle\ Responsabilidad:} Una \textbf{Interaction} es una acci\'on at\'omica reutilizable. \texttt{HacerClick} verifica visibilidad y estado habilitado \textbf{antes} de hacer clic --- siempre.
		\end{infobox}
		\begin{columns}
			\column{0.6\textwidth}
			\begin{keybox}
				\small
				\texttt{class HacerClick:}\\[-1pt]
				\texttt{\ \ def \_\_init\_\_(self, target: Target):}\\[-1pt]
				\texttt{\ \ \ \ self.\_target = target}\\[3pt]
				\texttt{\ \ def Ejecutar(self, gestor) -> None:}\\[-1pt]
				\texttt{\ \ \ \ alias = self.\_target.alias}\\[-1pt]
				\texttt{\ \ \ \ assert ElementoEsVisible(}\\[-1pt]
				\texttt{\ \ \ \ \ self.\_target, 6, 3.0)}\\[-1pt]
				\texttt{\ \ \ \ \ \ .Verificar(gestor), f"..."}\\[-1pt]
				\texttt{\ \ \ \ assert ElementoEsClickable(}\\[-1pt]
				\texttt{\ \ \ \ \ self.\_target, 4, 3.0)}\\[-1pt]
				\texttt{\ \ \ \ \ \ .Verificar(gestor), f"..."}\\[-1pt]
				\texttt{\ \ \ \ self.\_target.ObtenerElemento(}\\[-1pt]
				\texttt{\ \ \ \ \ gestor).click\_input()}
			\end{keybox}
			\column{0.38\textwidth}
			\begin{keybox}
				\textbf{\faGears\ Uso en un step:}\\[2pt]
				\texttt{HacerClick(}\\
				\texttt{\ CalculadoraPage}\\
				\texttt{\ \ .BOTON\_5}\\
				\texttt{).Ejecutar(}\\
				\texttt{\ context.gestor}\\
				\texttt{)}
			\end{keybox}
			\begin{advantagebox}
				\textbf{\faArrowRight\ Task vs Interaction:}\\
				\textbf{Task} = qu\'e hace el usuario\\
				\textbf{Interaction} = c\'omo lo ejecuta\\
				Los steps llaman Tasks.\\
				Las Tasks llaman Interactions.
			\end{advantagebox}
		\end{columns}
	\end{frame}

	\begin{frame}{\faSearch\ L\'ogica de Negocio: \texttt{question/ElementoEsVisible.py}}
		\begin{infobox}
			\textbf{\faInfoCircle\ Responsabilidad:} Una \textbf{Question} verifica el estado del SUT. Retorna \texttt{bool} sin hacer acciones --- solo observa. Se usa en \texttt{assert} para confirmar resultados esperados.
		\end{infobox}
		\begin{columns}
			\column{0.6\textwidth}
			\begin{keybox}
				\small
				\texttt{class ElementoEsVisible:}\\[-1pt]
				\texttt{\ def \_\_init\_\_(self, target: Target,}\\[-1pt]
				\texttt{\ \ reintentos\_max: int = 3,}\\[-1pt]
				\texttt{\ \ tiempo\_reintento: float = 1.0):}\\[-1pt]
				\texttt{\ \ self.\_target = target}\\[3pt]
				\texttt{\ def Verificar(self, gestor) -> bool:}\\[-1pt]
				\texttt{\ \ elemento = self.\_target}\\[-1pt]
				\texttt{\ \ \ .ObtenerElemento(gestor)}\\[-1pt]
				\texttt{\ \ for intento in range(}\\[-1pt]
				\texttt{\ \ \ 1, self.reintentos\_max + 1):}\\[-1pt]
				\texttt{\ \ \ if elemento.exists():}\\[-1pt]
				\texttt{\ \ \ \ return True}\\[-1pt]
				\texttt{\ \ \ time.sleep(self.tiempo\_reintento)}\\[-1pt]
				\texttt{\ \ return False}
			\end{keybox}
			\column{0.38\textwidth}
			\begin{keybox}
				\textbf{\faSearch\ Uso en un step:}\\[2pt]
				\texttt{assert ElementoEsVisible(}\\
				\texttt{\ CalculadoraPage}\\
				\texttt{\ \ .BOTON\_IGUAL}\\
				\texttt{).Verificar(}\\
				\texttt{\ context.gestor}\\
				\texttt{)}
			\end{keybox}
			\begin{infobox}
				\textbf{\faListUl\ Tambi\'en en question/:}\\
				\texttt{ElementoEsClickable.py}\\[2pt]
				Verifica que el elemento est\'a habilitado para interacci\'on.
			\end{infobox}
		\end{columns}
	\end{frame}

	\begin{frame}{\faExchange\ Flujo Completo: C\'omo Fluyen las Tres Capas}
		\begin{center}
			\begin{tikzpicture}[scale=0.88]
				\draw[fill=primaryblue!15, rounded corners=4pt] (0,4.2) rectangle (14,5.2);
				\node[font=\scriptsize\bfseries, text=primaryblue] at (1.8,4.9) {\faFileText\ Guiones};
				\node[font=\tiny] at (4.0,4.9) {\texttt{.feature}};
				\draw[->, thick, primaryblue] (5.0,4.7) -- (6.2,4.7);
				\node[font=\tiny, align=center] at (8.0,4.9) {\texttt{steps/given, when, then}};
				\draw[->, thick, primaryblue] (10.0,4.7) -- (11.0,4.7);
				\node[font=\tiny] at (12.5,4.9) {\texttt{context.gestor}};
				\node[font=\tiny, text=deepgray] at (7.0,4.45) {Orquesta sin l\'ogica t\'ecnica};

				\draw[->, very thick, deepgray] (7.0,4.2) -- (7.0,3.8);

				\draw[fill=premiumgold!20, rounded corners=4pt] (0,2.8) rectangle (14,3.8);
				\node[font=\scriptsize\bfseries, text=premiumgold!80!black] at (2.0,3.5) {\faWrench\ Librer\'ias};
				\node[font=\tiny] at (5.0,3.5) {\texttt{behave.ini}};
				\node[font=\tiny] at (8.0,3.5) {\texttt{HooksCicloVida.py}};
				\node[font=\tiny] at (11.5,3.5) {\texttt{LectorConfiguracion $\rightarrow$ settings.yaml}};
				\node[font=\tiny, text=deepgray] at (7.0,3.1) {Soporte transversal --- sin conocer al SUT};

				\draw[->, very thick, deepgray] (7.0,2.8) -- (7.0,2.4);

				\draw[fill=successgreen!15, rounded corners=4pt] (0,1.4) rectangle (14,2.4);
				\node[font=\scriptsize\bfseries, text=successgreen!80!black] at (2.0,2.1) {\faBuilding\ Negocio};
				\node[font=\tiny] at (4.5,2.1) {\texttt{Task.Abrir()}};
				\draw[->, thick, successgreen!70!black] (5.8,1.9) -- (6.8,1.9);
				\node[font=\tiny] at (8.2,2.1) {\texttt{HacerClick.Ejecutar()}};
				\draw[->, thick, successgreen!70!black] (9.8,1.9) -- (10.8,1.9);
				\node[font=\tiny] at (12.2,2.1) {\texttt{ElementoEsVisible.Verificar()}};

				\draw[->, very thick, deepgray] (7.0,1.4) -- (7.0,1.0);

				\draw[fill=deepgray!15, rounded corners=4pt] (0,0.0) rectangle (14,1.0);
				\node[font=\scriptsize\bfseries] at (2.5,0.5) {\faDesktop\ SUT};
				\node[font=\tiny, align=center] at (9.0,0.5)
					{CalculadoraPage (Targets) $\rightarrow$ pywinauto \texttt{click\_input()} / \texttt{exists()} $\rightarrow$ App Windows};
			\end{tikzpicture}
		\end{center}
	\end{frame}

	%% ===========================
	%% RESUMEN
	%% ===========================
	\section{\texorpdfstring{\faStar}{} Resumen de la Clase 4}

	\begin{frame}{\faStar\ S\'intesis: Las Tres Capas en el Framework Python Desktop}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{infobox}
				\textbf{\faFileText\ Guiones de Prueba}
				\begin{itemize}[label=\textcolor{primaryblue}{\faArrowRight}, leftmargin=*]
					\item \texttt{.feature}: Gherkin --- sin c\'odigo Python
					\item \texttt{steps/}: mapea Gherkin $\rightarrow$ framework
					\item \texttt{behave.ini} + \texttt{environment.py}: punto de entrada
				\end{itemize}
			\end{infobox}
			\begin{keybox}
				\textbf{\faWrench\ Librer\'ias Base}
				\begin{itemize}[label=\textcolor{premiumgold!80!black}{\faArrowRight}, leftmargin=*]
					\item \texttt{HooksCicloVida}: ciclo de vida
					\item \texttt{util/}: Target, LectorConfiguracion
					\item \texttt{config/settings-*.yaml}: entornos
				\end{itemize}
			\end{keybox}
			\column{0.5\textwidth}
			\begin{advantagebox}
				\textbf{\faBuilding\ L\'ogica de Negocio}
				\begin{itemize}[label=\textcolor{successgreen}{\faCheck}, leftmargin=*]
					\item \texttt{page/}: Targets del SUT (\texttt{CalculadoraPage})
					\item \texttt{tasks/}: acciones generales (\texttt{CargarDriver})
					\item \texttt{interaction/}: acciones at\'omicas (\texttt{HacerClick})
					\item \texttt{question/}: verificaciones (\texttt{ElementoEsVisible})
				\end{itemize}
			\end{advantagebox}
			\begin{warningbox}
				\textbf{\faArrowRight\ Pr\'oxima Clase}
				\begin{itemize}[label=\textcolor{warningorange}{\faBullseye}, leftmargin=*]
					\item \textbf{Clase 5}: T\'ecnicas BDD con Behave
					\item Escenarios, Outline, DataTables, Tags
				\end{itemize}
			\end{warningbox}
		\end{columns}
	\end{frame}

	\begin{frame}{\faGraduationCap\ Puntos Clave de la Clase 4}
		\begin{center}
			\begin{tikzpicture}[scale=1.05]
				\draw[fill=primaryblue!20, rounded corners=4pt] (0,3.2) rectangle (6.0,5.5);
				\node[font=\scriptsize\bfseries, text=primaryblue] at (3.0,5.25)
					{\faTag\ Separaci\'on de Responsabilidades};
				\node[font=\scriptsize, align=left, text width=5.5cm] at (3.0,4.2) {
					\textbullet\ \textbf{Guiones}: orquestan sin l\'ogica t\'ecnica\\
					\textbullet\ \textbf{Librer\'ias}: soporte reutilizable cross-SUT\\
					\textbullet\ \textbf{Negocio}: \'unico punto de contacto con el SUT\\
					\textbullet\ Un cambio de localizador $\rightarrow$ solo \texttt{page/}
				};
				\draw[fill=successgreen!20, rounded corners=4pt] (6.2,3.2) rectangle (12.2,5.5);
				\node[font=\scriptsize\bfseries, text=successgreen!80!black] at (9.2,5.25)
					{\faTag\ Clases Clave Vistas Hoy};
				\node[font=\scriptsize, align=left, text width=5.5cm] at (9.2,4.2) {
					\textbullet\ \texttt{HooksCicloVida}: cierra la app siempre\\
					\textbullet\ \texttt{CargarDriver}: abre la app desde YAML\\
					\textbullet\ \texttt{HacerClick}: clic con precondiciones\\
					\textbullet\ \texttt{ElementoEsVisible}: bool con reintentos
				};
				\draw[fill=premiumgold!25, rounded corners=4pt] (1.5,1.2) rectangle (10.7,2.9);
				\node[font=\scriptsize\bfseries] at (6.1,2.65)
					{\faLightbulbO\ La arquitectura ISTQB TAE v2.0 es la misma en Java y Python};
				\node[font=\scriptsize, align=center] at (6.1,2.15)
					{Los nombres cambian, el principio es id\'entico: capas con responsabilidad \'unica};
				\node[font=\scriptsize] at (6.1,1.65)
					{\faArrowRight\ Clase 5: T\'ecnicas BDD --- Escenarios, Outline, DataTables y Tags con Behave};
			\end{tikzpicture}
		\end{center}
		\begin{center}
			\colorbox{primaryblue!15}{\textbf{\faGraduationCap\ Ahora conoces la arquitectura completa. \textexclamdown Clase 5: llevamos Gherkin al l\'imite!}}
		\end{center}
	\end{frame}

	%% Lecciones aprendidas
	\begin{frame}{\faBookmark\ Lecciones Aprendidas}
		\begin{infobox}
			\textbf{\faStar\ En esta clase aprendimos:}
			\vspace{0.1cm}
			\begin{columns}
				\column{0.5\textwidth}
				\begin{itemize}[label=\textcolor{primaryblue}{\faCheckCircle}, leftmargin=*]
					\item Las \textbf{tres capas ISTQB CTAL-TAE v2.0} y a qu\'e carpetas mapean en el framework Python Desktop
					\item La capa \textbf{Guiones de Prueba}: \texttt{.feature}, \texttt{steps/}, \texttt{behave.ini}, \texttt{environment.py}
					\item La capa \textbf{Librer\'ias Base}: \texttt{HooksCicloVida}, \texttt{util/}, \texttt{config/settings-*.yaml}
				\end{itemize}
				\column{0.5\textwidth}
				\begin{itemize}[label=\textcolor{primaryblue}{\faCheckCircle}, leftmargin=*]
					\item La capa \textbf{L\'ogica de Negocio}: \texttt{page/} (Targets), \texttt{tasks/} (\texttt{CargarDriver}), \texttt{interaction/} (\texttt{HacerClick}), \texttt{question/} (\texttt{ElementoEsVisible})
					\item Por qu\'e \textbf{solo L\'ogica de Negocio conoce al SUT} y las otras capas son reutilizables
					\item Flujo: Feature $\rightarrow$ Step $\rightarrow$ Task $\rightarrow$ Interaction $\rightarrow$ Target $\rightarrow$ SUT
				\end{itemize}
			\end{columns}
		\end{infobox}
	\end{frame}

	\begin{frame}[plain]
		\begin{tikzpicture}[remember picture,overlay]
			\fill[deepgray!95!black] (current page.south west) rectangle (current page.north east);
			\fill[premiumgold] (current page.north west) rectangle ([yshift=-0.45cm]current page.north east);
			\fill[accentgreen!80] (current page.south west) rectangle ([yshift=0.45cm]current page.south east);
			\draw[white!25, line width=1pt, rounded corners=8pt]
				([xshift=1.5cm, yshift=1.2cm]current page.south west)
				rectangle ([xshift=-1.5cm, yshift=-1.2cm]current page.north east);
			\node[text=accentgreen!70, font=\fontsize{38}{38}\selectfont]
				at ([yshift=1.6cm]current page.center) {\faCheckCircle};
			\draw[premiumgold, line width=1.5pt]
				([xshift=-3.5cm, yshift=0.6cm]current page.center) --
				([xshift=3.5cm, yshift=0.6cm]current page.center);
			\node[text=white, font=\Large\bfseries, anchor=center]
				at ([yshift=0.0cm]current page.center) {Clase 4 Completada};
			\node[text=white!60, font=\small, anchor=center]
				at ([yshift=-0.65cm]current page.center)
				{Capas ISTQB CTAL-TAE v2.0 en el Framework Python Desktop};
			\node[text=premiumgold!80, font=\footnotesize, anchor=center]
				at ([yshift=-1.25cm]current page.center)
				{Curso de Automatizaci\'on Python Desktop};
			\draw[premiumgold, line width=1.5pt]
				([xshift=-3.5cm, yshift=-1.8cm]current page.center) --
				([xshift=3.5cm, yshift=-1.8cm]current page.center);
			\node[text=white!45, font=\scriptsize, anchor=center]
				at ([yshift=-2.3cm]current page.center)
				{\faArrowRight\ Siguiente: Clase 5 --- T\'ecnicas BDD con Behave};
		\end{tikzpicture}
	\end{frame}

\end{document}
'''

# Backup
shutil.copy2(DEST, DEST.with_suffix(".tex.bak2"))
print(f"Backup: {DEST.with_suffix('.tex.bak2')}")

DEST.write_text(CONTENT, encoding="utf-8", newline="\n")
lines = CONTENT.count("\n")
print(f"Escrito: {DEST}  ({lines} líneas)")
