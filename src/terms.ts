export const terms:Record<string,[string,string,string]>={
 cld:['Causal loop diagram (CLD)','A map of causal hypotheses. Signed arrows connect variables and closed paths show how effects feed back to their causes.','Debt increases rework, which crowds out cleanup and allows more debt to accumulate.'],
 system:['System','A set of connected elements whose interactions produce a pattern of behavior over time.','People, policies and tools together determine how quickly a change reaches production.'],
 stock:['Stock','An amount accumulated at a particular moment. Measure it by taking a snapshot.','At noon, 42 pull requests await review. The unit is pull requests.'],
 flow:['Flow','A rate at which something enters or leaves a stock. Measure it over an interval.','32 pull requests enter review per day. 18 leave per day. The queue grows by 14 per day.'],
 constraint:['Constraint','A factor that limits what the whole system can achieve under its current conditions.','A test environment shared by six teams can limit releases even when builds are fast.'],
 local:['Local optimization','Improving a measure for one part of a system without accounting for the overall outcome.','Developers open more pull requests while customer wait time grows.'],
 loop:['Feedback loop','A causal chain in which a change eventually influences the condition that started it.','Queue length triggers hiring. Hiring changes how fast the queue drains.'],
 reinforcing:['Reinforcing feedback','A loop that amplifies a change in its original direction. Growth and decline can both reinforce themselves.','More debt causes rework. Rework crowds out cleanup, allowing more debt to accumulate.'],
 delay:['Delay','Time between a change and its effect or the observation of that effect.','An autoscaler adds a pod now but sees its contribution two minutes later.'],
 boundary:['System boundary','A choice about which actors, processes and effects a model includes.','A service team stops the clock at commit. A shopper stops it at confirmation.'],
 emergence:['Emergence','A property of a whole arising from interactions among its parts.','Checkout reliability depends on which services must succeed together.'],
 coupling:['Coupling','The extent to which a change or failure in one part requires a response elsewhere.','Changing a tax field requires coordinated releases in three services.'],
 conway:['Conway’s law','The communication structure of an organization constrains the designs it produces.','Separate client and server groups may negotiate a stable interface at their organizational boundary.'],
 burden:['Shifting the burden','An archetype in which reliance on symptomatic relief weakens the ability to address the underlying problem.','Manual restarts consume the only time available for diagnosing a leak.'],
 archetype:['Systems archetype','A recurring pattern of causal relationships that suggests a hypothesis to test.','A short-term fix followed by worsening symptoms suggests looking for a delayed side effect.'],
 commons:['Tragedy of the commons','Individual incentives encourage use of a shared resource beyond what it can sustain.','Each project gains from extra CI jobs while all projects share the queue.'],
 throughput:['Throughput','The number of completed units crossing a chosen boundary per unit of time.','A runner pool finishes 40 builds per hour.'],
 balancing:['Balancing feedback','A loop that acts to close the gap between a measured state and a target.','A controller starts replicas when capacity falls below demand.'],
 wip:['Work in progress','Items that have started but have yet to finish, according to explicit start and finish rules.','Accepted engineering tickets count as active even when blocked on approval.'],
 posiwid:['POSIWID','Stafford Beer’s principle of examining recurring outcomes to infer operational purpose. Intent still needs separate evidence.','A team rewarded for full calendars may consistently leave urgent requests waiting.'],
 variety:['Requisite variety','Effective regulation requires enough distinct responses to handle the relevant disturbances that remain.','A platform handles routine deployments and delegates unusual recovery decisions to service owners.'],
 regulation:['Regulation','Keeping outcomes within acceptable limits despite disturbances.','A release policy limits exposure while allowing teams to choose deployment tools.'],
 probe:['Safe-to-fail probe','A bounded experiment with observable signals and a way to contain adverse consequences.','A team tries a new flow with consenting pilot users and rehearses rollback.'],
 complexity:['Complexity','A condition where interactions make outcomes difficult to predict reliably in advance.','Different tenant practices change how an identity workflow is adopted.'],
 ssm:['Soft Systems Methodology','A structured inquiry that compares different views of a problematic situation to find feasible changes.','Support and customers describe separately what it means to resolve a request.'],
 rich:['Rich picture','An informal drawing of actors, relationships, tensions and perspectives in a situation.','A support map includes the unresolved task, the closed ticket and the incentive to close it.'],
 coordination:['Coordination cost','Time and attention spent aligning interdependent work.','A senior engineer spends two hours explaining migration rules to a newcomer.'],
 leverage:['Leverage point','A place where an intervention can substantially change system behavior.','Giving teams safe rollback authority changes who can act during an outage.'],
 batch:['Batch size','The amount of work grouped into one transfer or release.','Five days of four changes each produce a batch of 20 changes.']
}

import {advanced} from './advanced.ts'
for(const l of advanced)terms[l.slug]=l.term
